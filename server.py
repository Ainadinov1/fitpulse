"""
FitPulse — Sports Training & Exercise Video Platform
Server & REST API (Python 3 standard library + sqlite3).
Supports Russian and English language localization.
"""

import json
import os
import sqlite3
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = int(os.environ.get("PORT", 3000))
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
PUBLIC_DIR = os.path.join(BASE_DIR, "public")
DB_PATH = os.path.join(DATA_DIR, "workout.db")


def init_db():
    os.makedirs(DATA_DIR, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()

    # Exercises table
    cur.execute("""
    CREATE TABLE IF NOT EXISTS exercises (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,
        name_ru TEXT NOT NULL,
        name_en TEXT NOT NULL,
        target_muscle_ru TEXT NOT NULL,
        target_muscle_en TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        equipment TEXT NOT NULL,
        youtube_id TEXT NOT NULL,
        thumbnail_url TEXT NOT NULL,
        description_ru TEXT NOT NULL,
        description_en TEXT NOT NULL,
        technique_ru TEXT NOT NULL,
        technique_en TEXT NOT NULL,
        mistakes_ru TEXT NOT NULL,
        mistakes_en TEXT NOT NULL,
        coach_tip_ru TEXT NOT NULL,
        coach_tip_en TEXT NOT NULL,
        sets_reps_ru TEXT NOT NULL,
        sets_reps_en TEXT NOT NULL
    )
    """)

    # Programs table
    cur.execute("""
    CREATE TABLE IF NOT EXISTS programs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        title_ru TEXT NOT NULL,
        title_en TEXT NOT NULL,
        level_ru TEXT NOT NULL,
        level_en TEXT NOT NULL,
        duration TEXT NOT NULL,
        description_ru TEXT NOT NULL,
        description_en TEXT NOT NULL,
        image_url TEXT NOT NULL,
        exercise_ids TEXT NOT NULL
    )
    """)

    # Custom workouts table
    cur.execute("""
    CREATE TABLE IF NOT EXISTS custom_workouts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        created_at TEXT NOT NULL,
        exercises_json TEXT NOT NULL
    )
    """)

    cur.execute("SELECT COUNT(*) FROM exercises")
    if cur.fetchone()[0] == 0:
        seed_exercises(cur)

    cur.execute("SELECT COUNT(*) FROM programs")
    if cur.fetchone()[0] == 0:
        seed_programs(cur)

    conn.commit()
    conn.close()


def seed_exercises(cur):
    exercises = [
        # --- CHEST ---
        (
            "chest",
            "Жим штанги лежа на горизонтальной скамье",
            "Barbell Flat Bench Press",
            "Большая грудная мышца, передняя дельта, трицепс",
            "Pectoralis major, anterior deltoid, triceps",
            "intermediate", "barbell", "4Y2ZdHCOXok",
            "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&auto=format&fit=crop&q=80",
            "Фундаментальное базовое упражнение для построения мощной и массивной грудной клетки.",
            "The quintessential compound movement for building maximum upper body pressing strength and chest mass.",
            "1. Лягте на скамью, сведите лопатки вместе и плотно упритесь стопами в пол.\n2. Возьмите гриф хватом чуть шире плеч.\n3. Снимите штангу и плавно опустите ее к нижней части груди на вдохе.\n4. Мощно выжмите гриф вверх на выдохе, не разводя лопатки.",
            "1. Lie on the bench, retract your scapulae and plant your feet firmly on the floor.\n2. Grip the bar slightly wider than shoulder-width.\n3. Unrack and lower the bar under control to your lower-mid chest.\n4. Press back up explosively while keeping your shoulder blades pinched.",
            "• Отрыв таза от скамьи\n• Разведение локтей под углом 90 градусов (риск травмы плеча)\n• Отскок штанги от грудной клетки",
            "• Flaring elbows at 90 degrees (strains rotator cuffs)\n• Bouncing the bar off the ribcage\n• Lifting glutes off the bench",
            "Сохраняйте угол в локтях около 60-75 градусов относительно корпуса и сжимайте гриф так, будто хотите его согнуть.",
            "Keep your elbows tucked at roughly 60-75 degrees and squeeze the barbell hard as if trying to bend it.",
            "4 подхода по 6-10 повторений, отдых 90-120 сек",
            "4 sets of 6-10 reps, 90-120s rest"
        ),
        (
            "chest",
            "Жим гантелей на наклонной скамье (30°)",
            "Incline Dumbbell Press (30°)",
            "Верхний отдел грудных мышц (ключичная часть), передняя дельта",
            "Upper pectoral (clavicular head), anterior deltoid, triceps",
            "beginner", "dumbbell", "0G2_XV7slIg",
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=700&auto=format&fit=crop&q=80",
            "Акцентирует нагрузку на верхнюю треть груди, придавая ей объемный и наполненный вид.",
            "Targets the upper chest fibers to create a full, athletic chest profile with greater range of motion.",
            "1. Установите скамью под углом 30-45 градусов.\n2. Поднимите гантели к плечам, сведите лопатки.\n3. Выжмите гантели вверх по дуге, сводя их в верхней точке.\n4. Подконтрольно опустите гантели до ощущения растяжения в груди.",
            "1. Set bench angle to 30-45 degrees.\n2. Kick dumbbells up to shoulder level and retract shoulder blades.\n3. Press up in a gentle arc, bringing dumbbells close at the peak.\n4. Lower under control feeling a deep chest stretch.",
            "• Слишком крутой угол скамьи (свыше 45° переносит нагрузку на плечи)\n• Соударение гантелей наверху",
            "• Incline set too high (>45° shifts load to front delts)\n• Clanging dumbbells at the top\n• Arching lower back excessively",
            "В верхней точке фокусируйтесь на сведении бицепсов к груди, а не просто на выпрямлении локтей.",
            "At the top, focus on driving your inner biceps toward your chest rather than just locking your elbows.",
            "3-4 подхода по 8-12 повторений, отдых 90 сек",
            "3-4 sets of 8-12 reps, 90s rest"
        ),
        (
            "chest",
            "Классические отжимания от пола",
            "Standard Push-Ups",
            "Грудные мышцы, трицепсы, мышцы кора (стабилизаторы)",
            "Pectoralis major, triceps, core stabilizers, anterior deltoids",
            "beginner", "bodyweight", "IODxDxX7oi4",
            "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=700&auto=format&fit=crop&q=80",
            "Золотой стандарт работы с собственным весом для развития груди и силы всего плечевого пояса.",
            "The timeless gold standard bodyweight builder for chest, triceps, and functional anterior chain stability.",
            "1. Примите упор лежа: руки шире плеч, тело составляет одну прямую линию.\n2. Напрягите пресс и ягодицы.\n3. Опускайтесь вниз до касания грудью пола (угол в локтях 45-60°).\n4. Мощно вытолкните себя вверх.",
            "1. Start in a high plank: hands slightly wider than shoulders, body in a rigid straight line.\n2. Brace glutes and abs tightly.\n3. Lower down until chest is an inch off the floor.\n4. Push back up decisively without sagging.",
            "• Провисание поясницы вниз\n• Разведение локтей в стороны 'буквой Т'",
            "• Sagging hips and lower back hyperextension\n• Flaring elbows into a 'T' shape",
            "Представляйте, что вы отталкиваете пол от себя, а не просто поднимаете свое тело.",
            "Cue yourself to push the earth away from you rather than just lifting your body.",
            "3-4 подхода по 15-20 повторений, отдых 60 сек",
            "3-4 sets of 15-20 reps, 60s rest"
        ),
        (
            "chest",
            "Сведение рук в кроссовере (Cable Flyes)",
            "Cable Crossover Flyes",
            "Изолированная проработка груди, внутренняя и нижняя части",
            "Pectoralis major (sternal & inner fibers), serratus anterior",
            "intermediate", "cable", "taI4XduLpBe",
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&auto=format&fit=crop&q=80",
            "Обеспечивает постоянное мышечное натяжение по всей амплитуде движения и пиковое сокращение.",
            "Maintains continuous tension throughout the entire arc of motion for skin-tearing chest pump and peak contraction.",
            "1. Возьмитесь за рукоятки верхних или средних блоков, шагните вперед.\n2. Слегка согните локти и зафиксируйте этот угол.\n3. На выдохе плавно сведите руки перед собой.\n4. Задержитесь на 1 секунду в точке пикового сокращения.",
            "1. Grab D-handles from cables, take a staggered step forward.\n2. Keep a soft bend in elbows and lock joint angle in place.\n3. Bring hands together in a hugging motion on exhale.\n4. Hold peak squeeze for a 1-second pause.",
            "• Превращение сведения в жим (сгибание и разгибание локтей)\n• Раскачивание корпусом",
            "• Bending elbows during movement turning fly into press\n• Using momentum and swinging the torso",
            "Движение должно напоминать обнимание огромного дерева — сохраняйте постоянный радиус рук.",
            "Imagine you are hugging a giant barrel or redwood tree to keep the arc constant.",
            "3-4 подхода по 12-15 повторений, отдых 60 сек",
            "3-4 sets of 12-15 reps, 60s rest"
        ),

        # --- BACK ---
        (
            "back",
            "Подтягивания на турнике широким хватом",
            "Wide-Grip Pull-Ups",
            "Широчайшие мышцы спины, бицепс, трапеция, ромбовидные",
            "Latissimus dorsi, biceps brachii, rhomboids, rear deltoids",
            "intermediate", "bodyweight", "eGo4IYlbE5g",
            "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=700&auto=format&fit=crop&q=80",
            "Лучшее упражнение для создания V-образного силуэта и мощной ширины спины.",
            "The undisputed king of upper body pulling movements for creating an imposing V-taper aesthetic.",
            "1. Возьмитесь за перекладину хватом шире плеч.\n2. Полностью повисните, расправив широчайшие.\n3. На выдохе потянитесь грудью к перекладине за счет сведения лопаток вниз.\n4. Подконтрольно вернитесь в исходное положение.",
            "1. Hang from the bar with palms facing away, grip wider than shoulders.\n2. Initiate the pull by depressing scapulae down and back.\n3. Drive elbows down toward your back pockets until chin clears bar.\n4. Lower under complete control.",
            "• Рывки ногами и раскачивание (киппинг)\n• Неполная амплитуда (подтягивание только до глаз)",
            "• Excessive swinging and kipping from hips\n• Half-reps without full extension at the bottom",
            "Думайте не о том, чтобы подтянуть себя руками, а о том, чтобы направить локти к ребрам.",
            "Focus on driving your elbows down toward your hip pockets rather than pulling with your arms.",
            "3-4 подхода на максимум (8-12 повторений), отдых 90 сек",
            "3-4 sets to near-failure (8-12 reps), 90s rest"
        ),
        (
            "back",
            "Тяга штанги в наклоне к поясу",
            "Barbell Bent-Over Row",
            "Вся спина: широчайшие, трапеции, ромбовидные, разгибатели",
            "Latissimus dorsi, rhomboids, middle & lower traps, erector spinae",
            "intermediate", "barbell", "G8l_8chR5BE",
            "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=700&auto=format&fit=crop&q=80",
            "Строит невероятную плотность и толщину спины, укрепляя мышечный корсет позвоночника.",
            "Unrivaled builder of back thickness, scapular retractors, and posterior chain isometric endurance.",
            "1. Ноги на ширине плеч, наклонитесь вперед под углом 45° с прямой спиной.\n2. Гриф скользит вдоль бедер.\n3. На выдохе потяните штангу к низу живота, прижимая локти к бокам.\n4. В верхней точке максимально сожмите лопатки.",
            "1. Feet shoulder-width apart, hinge hips back keeping spine neutral at ~45°.\n2. Let barbell hang in front of shins.\n3. Pull the bar into lower abdomen driving elbows rearward.\n4. Squeeze shoulder blades together firmly at the top.",
            "• Округление поясничного отдела (опасно для дисков!)\n• Подъем корпуса во время тяги за счет инерции",
            "• Rounding lower back under load\n• Standing up too upright using momentum to jerk weight",
            "Держите грудь расправленной ('колесом'), а шею нейтральной, глядя в пол в метре перед собой.",
            "Keep chest proudly up and maintain a neutral neck looking roughly 4-5 feet in front of you.",
            "4 подхода по 8-10 повторений, отдых 90 сек",
            "4 sets of 8-10 reps, 90s rest"
        ),
        (
            "back",
            "Тяга верхнего блока к груди",
            "Lat Pulldown",
            "Широчайшие мышцы спины, большая круглая, бицепс",
            "Latissimus dorsi, teres major, biceps, lower traps",
            "beginner", "cable", "CAwf7n6Luuc",
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&auto=format&fit=crop&q=80",
            "Отличная альтернатива подтягиваниям, позволяющая филигранно дозировать нагрузку и чувствовать спину.",
            "A prime vertical pulling exercise enabling precise load progression and deep lat isolation.",
            "1. Отрегулируйте валик для коленей, возьмитесь широким хватом.\n2. Слегка отклоните корпус назад (на 10-15°).\n3. Потяните рукоять к верхней части грудины.\n4. Плавно верните трос в исходную точку.",
            "1. Secure knees beneath pads and grip handle slightly wider than shoulders.\n2. Lean back slightly (~15 degrees).\n3. Pull bar down toward your collarbone while opening your chest.\n4. Smoothly control the weight back up.",
            "• Сильное отклонение назад (превращение в горизонтальную тягу)\n• Тяга за голову (травмирует плечевые суставы)",
            "• Excessive backward layback turning pull into a row\n• Pulling behind the neck which stresses rotator cuff",
            "Используйте 'обезьяний хват' (без участия большого пальца) для выключения предплечий из работы.",
            "Try a thumbless grip to minimize forearm and bicep involvement and maximize lat recruitment.",
            "3-4 подхода по 10-12 повторений, отдых 60-75 сек",
            "3-4 sets of 10-12 reps, 60-75s rest"
        ),

        # --- LEGS & GLUTES ---
        (
            "legs",
            "Классические приседания со штангой на плечах",
            "Barbell Back Squat",
            "Квадрицепсы, ягодичные мышцы, бицепс бедра, кор",
            "Quadriceps, gluteus maximus, hamstrings, adductors, core",
            "intermediate", "barbell", "ultWZbUMPL8",
            "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=700&auto=format&fit=crop&q=80",
            "Главное упражнение для ног и всего тела, стимулирующее мощный анаболический отклик.",
            "The king of leg development and full-body athletic power, driving maximal strength and hormonal stimulus.",
            "1. Разместите гриф на трапециях, стопы на ширине плеч, носки чуть в стороны.\n2. Сделайте глубокий вдох, напрягите пресс.\n3. Отводя таз назад и сгибая колени, опуститесь минимум до параллели бедер с полом.\n4. Мощно встаньте, толкаясь всей стопой.",
            "1. Position bar on upper traps, feet shoulder-width apart with toes angled out ~20°.\n2. Take a deep diaphragmatic breath into abdomen.\n3. Hinge hips back and bend knees, sinking down to at least parallel depth.\n4. Drive aggressively upward through mid-foot.",
            "• Завал коленей внутрь при подъеме\n• 'Клевок' тазом в нижней точке (округление поясницы)\n• Отрыв пяток от пола",
            "• Knees caving inwards (valgus collapse)\n• Butt wink / lower back flexion at the bottom\n• Heels lifting off the floor",
            "Представляйте, что стопами вы пытаетесь разорвать пол в стороны — это сразу включит ягодицы.",
            "Create 'external torque' by imagining you are spreading the floor apart with your feet.",
            "4 подхода по 6-8 повторений, отдых 120 сек",
            "4 sets of 6-8 reps, 120s rest"
        ),
        (
            "legs",
            "Румынская становая тяга с гантелями/штангой",
            "Romanian Deadlift (RDL)",
            "Бицепс бедра (задняя поверхность), ягодичные, разгибатели спины",
            "Hamstrings, gluteus maximus, erector spinae, forearms",
            "intermediate", "dumbbell", "jEy_czb3RKA",
            "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=700&auto=format&fit=crop&q=80",
            "Эталонное движение для проработки задней мышечной цепи и идеальной формы ягодиц.",
            "The gold standard hinge movement for targeting hamstrings, glute hypertrophy, and posture.",
            "1. Встаньте прямо, удерживая вес перед бедрами.\n2. Колени слегка согнуты и зафиксированы.\n3. Отводите таз назад, ведя снаряд строго вдоль ног до середины голени.\n4. Напряжением ягодиц вернитесь в исходное положение.",
            "1. Stand tall holding weight in front of thighs with slight soft knee bend.\n2. Push hips directly backward, sliding weights along shins.\n3. Lower until you feel maximum stretch across hamstrings.\n4. Squeeze glutes hard to snap hips forward to neutral.",
            "• Сгибание коленей как в приседе (нагрузка уходит с бицепса бедра)\n• Сгорбленная спина",
            "• Squatting the weight down rather than hinging at hips\n• Rounding the thoracic and lumbar spine",
            "Движение идет от таза: представьте, что сзади вас стена, и вы хотите коснуться ее ягодицами.",
            "Think of reaching back to touch an imaginary wall behind you with your glutes on every rep.",
            "4 подхода по 10-12 повторений, отдых 90 сек",
            "4 sets of 10-12 reps, 90s rest"
        ),
        (
            "legs",
            "Выпады с гантелями в руках",
            "Walking / Static Dumbbell Lunges",
            "Квадрицепсы, ягодицы, внутренняя поверхность бедра, баланс",
            "Quadriceps, glutes, hamstrings, stabilizers & hip adductors",
            "beginner", "dumbbell", "D7KaRcUTQeE",
            "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=700&auto=format&fit=crop&q=80",
            "Унилатеральное упражнение, устраняющее мышечный дисбаланс и укрепляющее стабилизаторы таза.",
            "Unilateral powerhouse exercise that corrects strength asymmetries and carves out glute-quad separation.",
            "1. Возьмите гантели по бокам, сделайте широкий шаг вперед.\n2. Опуститесь вниз так, чтобы оба колена образовали угол 90°.\n3. Заднее колено едва касается пола.\n4. Оттолкнитесь пяткой передней ноги и вернитесь назад.",
            "1. Hold dumbbells at sides with tall posture, take a long forward step.\n2. Descend smoothly until both knees bend to approximately 90 degrees.\n3. Hover trailing knee barely above floor.\n4. Drive through front heel to step back or walk forward.",
            "• Шаг слишком короткий (колено выходит далеко за носок)\n• Завал корпуса вперед",
            "• Step too short causing extreme knee shear over toes\n• Slouching shoulders forward losing spine brace",
            "Для большего акцента на ягодицы слегка наклоните корпус вперед на 15 градусов.",
            "Lean torso forward slightly (~15 degrees) over the lead thigh to dramatically boost glute activation.",
            "3 подхода по 10-12 повторений на каждую ногу, отдых 60 сек",
            "3 sets of 10-12 reps per leg, 60s rest"
        ),

        # --- SHOULDERS ---
        (
            "shoulders",
            "Армейский жим штанги стоя (Overhead Press)",
            "Standing Overhead Press (OHP)",
            "Передняя и средняя дельты, трицепсы, трапеция, кора",
            "Anterior & lateral deltoids, triceps brachii, upper traps, core",
            "intermediate", "barbell", "2yjwXTZQDDI",
            "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=700&auto=format&fit=crop&q=80",
            "Истинный тест силы верхней части тела, формирующий широкие и массивные плечи.",
            "The ultimate test of vertical pressing strength and shoulder girdle integrity.",
            "1. Возьмите гриф на уровне ключиц хватом на ширине плеч.\n2. Сожмите ягодицы и пресс для монолитной стойки.\n3. Выжмите штангу строго вертикально над головой.\n4. В верхней точке зафиксируйте руки на одной линии с ушами.",
            "1. Rest bar across anterior deltoids and collarbone, grip shoulder-width.\n2. Tighten glutes, quads, and abdominal wall.\n3. Press bar straight up, pulling chin back slightly to clear path.\n4. Lockout barbell directly overhead inline with spine.",
            "• Чрезмерный прогиб в пояснице (опасно для позвоночника!)\n• Жим штанги по дуге вперед, а не вверх",
            "• Excessive lumbar hyperextension (leaning back too far)\n• Pushing bar forward away from center of gravity",
            "Сожмите ягодицы изо всех сил — это мгновенно снимет нежелательное давление с поясницы.",
            "Squeeze your glutes as hard as possible throughout to lock your pelvis and protect your lower back.",
            "4 подхода по 6-8 повторений, отдых 90-120 сек",
            "4 sets of 6-8 reps, 90-120s rest"
        ),
        (
            "shoulders",
            "Махи гантелями через стороны стоя",
            "Dumbbell Lateral Raises",
            "Средняя (боковая) дельтовидная мышца",
            "Lateral (medial) deltoid, supraspinatus",
            "beginner", "dumbbell", "3VcKaXpzqRo",
            "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=700&auto=format&fit=crop&q=80",
            "Ключевое изолированное упражнение для визуального расширения плеч и 'пушечных' дельт.",
            "The premier isolation exercise for building rounded, 3D cap-like shoulder width.",
            "1. Держите гантели по бокам, слегка согнув локти.\n2. На выдохе поднимите руки через стороны до уровня параллели с полом.\n3. Ведущая точка — ваши локти, а не кисти.\n4. Медленно опустите вес за 2 секунды.",
            "1. Hold dumbbells at sides with a slight soft bend in elbows.\n2. Raise arms out laterally until elbows align with shoulder height.\n3. Lead the ascent with your elbows, not your wrists.\n4. Lower down with a disciplined 2-second negative.",
            "• Рывки телом и подбрасывание веса (читинг)\n• Подъем кистей выше локтей (включает трапецию)",
            "• Using body swing and momentum to heave heavy dumbbells\n• Raising wrists higher than elbows",
            "Представьте, что в руках вы держите кувшины с водой и в верхней точке слегка выливаете воду из них.",
            "Pour the pitchers: slightly turn pinkies upward at peak to maximize lateral head isolation.",
            "4 подхода по 12-15 повторений, отдых 60 сек",
            "4 sets of 12-15 reps, 60s rest"
        ),

        # --- ARMS ---
        (
            "arms",
            "Подъем штанги на бицепс стоя",
            "Standing Barbell Bicep Curl",
            "Двуглавая мышца плеча (бицепс), плечелучевая мышца",
            "Biceps brachii (long & short heads), brachialis, brachioradialis",
            "beginner", "barbell", "kwG2ipFRgfo",
            "https://images.unsplash.com/photo-1581009146147-380026e6fb1c?w=700&auto=format&fit=crop&q=80",
            "Классика бодибилдинга для наращивания массивного пика и объема бицепсов.",
            "The undisputed classic staple for building thick biceps and sleeve-stretching arm circumference.",
            "1. Встаньте ровно, гриф в руках хватом снизу на ширине плеч.\n2. Локти прижаты к бокам и неподвижны.\n3. Сгибая руки, поднимите штангу к уровню груди.\n4. Сожмите бицепс вверху на 1 секунду и плавно опустите.",
            "1. Stand erect holding bar with underhand grip at shoulder-width.\n2. Pin elbows to ribcage and lock them into place.\n3. Curl bar upward toward chest by flexing biceps.\n4. Squeeze biceps hard at the peak before controlling the eccentric.",
            "• Вывод локтей вперед во время подъема\n• Раскачивание корпусом назад (читинг)",
            "• Shifting elbows forward taking tension off biceps\n• Leaning back and swinging hips to hoist the load",
            "Прижмите локти к корпусу и не позволяйте им смещаться — только чистая работа мышц.",
            "Glue your elbows to your sides: treat them like a fixed hinge for true bicep isolation.",
            "3-4 подхода по 10-12 повторений, отдых 60 сек",
            "3-4 sets of 10-12 reps, 60s rest"
        ),
        (
            "arms",
            "Французский жим лежа со штангой (Skull Crushers)",
            "Lying Triceps Extension (Skull Crushers)",
            "Все три головки трицепса (особенно длинная головка)",
            "Triceps brachii (long, lateral, and medial heads)",
            "intermediate", "barbell", "d_KZxkH_toI",
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&auto=format&fit=crop&q=80",
            "Создает 2/3 объема руки за счет глубокой растяжки и пиковой нагрузки на трицепс.",
            "Supercharges the triceps by isolating the long head through an unmatched stretched position.",
            "1. Лягте на скамью, удерживая EZ-гриф на вытянутых руках.\n2. Слегка отклоните плечи назад от вертикали (на 10-15°).\n3. Сгибая только локти, опустите гриф к макушке или за голову.\n4. Мощно разогните руки обратно.",
            "1. Lie on flat bench holding EZ-curl bar above chest with arms extended.\n2. Angle upper arms back ~15° from vertical to maintain constant tension.\n3. Bend at elbows to lower bar smoothly to forehead or just behind crown.\n4. Extend elbows fully back to starting angle.",
            "• Разведение локтей в стороны\n• Движение в плечевом суставе вместо локтевого",
            "• Flaring elbows wide apart stressing connective tissue\n• Moving shoulders rather than isolating the elbow hinge",
            "Опускайте штангу чуть за голову, а не ко лбу — это увеличит растяжение длинной головки трицепса.",
            "Lower the weight slightly beyond the top of your head to keep continuous tension on the long head.",
            "3-4 подхода по 10-12 повторений, отдых 60-75 сек",
            "3-4 sets of 10-12 reps, 60-75s rest"
        ),

        # --- CORE & ABS ---
        (
            "core",
            "Планка на предплечьях (Elbow Plank)",
            "Forearm Plank",
            "Поперечная мышца живота, прямая мышца, стабилизаторы кора",
            "Transverse abdominis, rectus abdominis, glutes, core stability",
            "beginner", "bodyweight", "ASdvN_XEl_c",
            "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=700&auto=format&fit=crop&q=80",
            "Изометрический фундамент крепкого пресса и защиты поясницы от болей и травм.",
            "The definitive isometric pillar builder for abdominal endurance and lumbar resilience.",
            "1. Встаньте в упор на предплечья, локти строго под плечами.\n2. Ноги прямые, стопы вместе.\n3. Подкрутите таз, напрягите ягодицы и втяните живот.\n4. Удерживайте тело единой струной, ровно дыша.",
            "1. Support bodyweight on forearms with elbows directly under shoulders.\n2. Extend legs back, feet together.\n3. Tuck pelvis into posterior tilt, squeeze glutes, and draw navel in.\n4. Hold the rigid bridge without letting hips drop or rise.",
            "• Провисание таза вниз к полу\n• Задирание ягодиц вверх пирамидкой\n• Задержка дыхания",
            "• Sagging lower back stressing lumbar vertebrae\n• Piking hips high into the air\n• Holding your breath",
            "Не просто висите в планке: активно подтягивайте локти к носкам, создавая мощное напряжение.",
            "Perform an 'active RKC plank': actively drag your elbows toward your toes to spike ab tension.",
            "3 подхода по 45-60 секунд, отдых 45 сек",
            "3 sets of 45-60 seconds, 45s rest"
        ),
        (
            "core",
            "Подъем ног в висе на перекладине",
            "Hanging Leg / Knee Raises",
            "Нижняя часть пресса, подвздошно-поясничные мышцы, хват",
            "Rectus abdominis (lower emphasis), hip flexors, obliques, grip",
            "intermediate", "bodyweight", "Pr1ieGZ5tkQ",
            "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=700&auto=format&fit=crop&q=80",
            "Одно из самых мощных упражнений для рельефных кубиков и глубоких мышц живота.",
            "High-impact calisthenics movement that carves razor-sharp abdominal definition.",
            "1. Повисните на турнике на прямых руках.\n2. Без раскачки, за счет пресса поднимите прямые или согнутые ноги.\n3. Подкрутите таз вперед в верхней точке.\n4. Медленно опустите ноги вниз.",
            "1. Hang from a pull-up bar with an overhand grip.\n2. Without swinging, contract abs to raise straight legs or knees.\n3. Curl pelvis upward toward sternum at the peak.\n4. Lower under strict control resisting gravity.",
            "• Использование маха ногами и раскачки\n• Подъем ног только за счет сгибателей бедра без скручивания таза",
            "• Relying on momentum and body swing\n• Lifting legs with hip flexors alone without curling pelvis",
            "Задача — не просто поднять ноги, а подкрутить таз к груди, как при обычном скручивании.",
            "The magic happens when your pelvis rolls up toward your ribs: curl your hips, don't just lift legs.",
            "3-4 подхода по 12-15 повторений, отдых 60 сек",
            "3-4 sets of 12-15 reps, 60s rest"
        ),

        # --- CARDIO & HIIT ---
        (
            "cardio",
            "Бёрпи (Burpees)",
            "Full Body Burpees",
            "Все тело: сердечно-сосудистая система, ноги, грудь, кор",
            "Full body cardiovascular endurance, quads, chest, shoulders",
            "intermediate", "bodyweight", "dZgVxmf6jkA",
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&auto=format&fit=crop&q=80",
            "Взрывное функциональное упражнение для сжигания калорий и развития выносливости.",
            "The ultimate explosive conditioning drill for torching fat, boosting VO2 max, and grit.",
            "1. Из положения стоя присядьте и упритесь ладонями в пол.\n2. В прыжке выбросьте ноги назад в упор лежа и коснитесь грудью пола.\n3. Отожмитесь, подтяните ноги к рукам.\n4. Мощно выпрыгните вверх с хлопком над головой.",
            "1. From standing, drop down placing hands flat on floor.\n2. Kick feet back into plank and touch chest to floor.\n3. Push up, snap feet forward outside hands.\n4. Explode vertically into the air clapping hands overhead.",
            "• Приземление на прямые ноги (ударная нагрузка на суставы)\n• Прогиб поясницы при падении на пол",
            "• Landing with locked stiff knees\n• Hyperextending lower back when dropping to floor",
            "Сохраняйте ритмичное дыхание: вдох при падении вниз, мощный выдох при взрывном прыжке.",
            "Establish a smooth breathing rhythm: inhale on the descent, exhale with force on the jump.",
            "3-4 подхода по 15 повторений или интервалы 40/20 сек",
            "3-4 sets of 15 reps or 40s on / 20s rest"
        ),

        # --- STRETCHING & RECOVERY ---
        (
            "stretch",
            "Растяжка задней поверхности бедра и спины",
            "Seated Hamstring & Back Stretch",
            "Подколенные сухожилия, поясница, икроножные мышцы",
            "Hamstrings, lower back, calves, thoracic spine",
            "beginner", "bodyweight", "g_tea8ZNk5A",
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&auto=format&fit=crop&q=80",
            "Снимает спазмы и усталость после тяжелых приседаний и тяг, восстанавливает гибкость.",
            "Decompresses the posterior chain, reduces post-workout soreness, and unlocks mobility.",
            "1. Сядьте на коврик с выпрямленными ногами.\n2. Вытяните позвоночник вверх на вдохе.\n3. На выдохе плавно наклоняйтесь вперед от тазобедренных суставов к стопам.\n4. Удерживайте мягкое натяжение 30-45 секунд.",
            "1. Sit on mat with legs extended straight in front of you.\n2. Inhale deeply lengthening your spine.\n3. Exhale and hinge from hips reaching forward toward feet.\n4. Breathe gently into the stretch for 30-45 seconds.",
            "• Рывковые движения\n• Сгибание только в шее вместо тазобедренного наклона",
            "• Aggressive bouncing\n• Collapsing into the neck rather than reaching with the chest",
            "Не тянитесь с силой: расслабляйтесь на каждом выдохе, позволяя мышцам удлиниться естественно.",
            "Never force range: relax deeper on every exhale and let gravity guide your stretch.",
            "3 удержания по 30-45 секунд",
            "3 holds of 30-45 seconds"
        ),
        (
            "legs",
            "Жим ногами в тренажере под 45°",
            "45° Incline Leg Press",
            "Квадрицепсы, ягодичные мышцы, приводящие мышцы бедра",
            "Quadriceps, gluteus maximus, adductor magnus",
            "beginner", "machine", "IZxyjW7MPJQ",
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&auto=format&fit=crop&q=80",
            "Мощный базовый тренажер, позволяющий безопасно нагрузить квадрицепсы огромным весом без осевой нагрузки на позвоночник.",
            "Heavy compound machine movement to overload quad hypertrophy safely with minimal spinal compression.",
            "1. Плотно прижмите спину и таз к спинке сиденья.\n2. Поставьте стопы на платформу на ширине плеч.\n3. Снимите фиксаторы и подконтрольно опустите платформу до угла 90° в коленях.\n4. Мощно выжмите платформу, не блокируя колени в верхней точке.",
            "1. Plant back and sacrum flat against backrest.\n2. Place feet shoulder-width on carriage platform.\n3. Lower carriage smoothly until knees reach 90 degrees.\n4. Press platform back without hyperextending knees.",
            "• Отрыв таза или поясницы от спинки тренажера\n• Полное «вставление» (защелкивание) коленей вверху",
            "• Lifting hips/sacrum off pad\n• Locking out knees violently at peak",
            "Никогда не выпрямляйте колени до щелчка в верхней точке — держите их слегка согнутыми для спасения суставов.",
            "Keep a soft bend at the knees at lockout to keep tension on quads and protect joints.",
            "3-4 подхода по 10-12 повторений, отдых 90 сек",
            "3-4 sets of 10-12 reps, 90s rest"
        ),
        (
            "legs",
            "Сгибание ног лежа в тренажере",
            "Lying Hamstring Leg Curls",
            "Бицепс бедра (двуглавая мышца бедра), подколенные сухожилия",
            "Hamstrings (biceps femoris, semitendinosus, semimembranosus)",
            "beginner", "machine", "1Tq3QdYUuHs",
            "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=700&auto=format&fit=crop&q=80",
            "Главное изолирующее движение для утолщения и рельефа задней поверхности бедра.",
            "Premier direct isolation exercise for peak hamstring knee flexion and posterior development.",
            "1. Отрегулируйте валик так, чтобы он лежал чуть ниже икроножных мышц.\n2. Прижмите таз к подушке и держитесь за рукояти.\n3. На выдохе мощно согните ноги к ягодицам.\n4. Задержитесь на полсекунды и медленно опустите вес.",
            "1. Set roller pad right below calves.\n2. Keep hips glued firmly to bench holding handles.\n3. Curl ankles up towards glutes with force.\n4. Squeeze peak contraction for 1 sec and lower eccentric under control.",
            "• Задирание таза вверх при сгибании\n• Бросание веса вниз без сопротивления",
            "• Hips elevating off bench\n• Letting weights crash without resisting negative",
            "Натягивайте носки на себя (дорсифлексия) — это дополнительно нагрузит бицепс бедра.",
            "Pull toes towards shins (dorsiflexion) to maximize hamstring tension.",
            "3 подхода по 12-15 повторений, отдых 60 сек",
            "3 sets of 12-15 reps, 60s rest"
        ),
        (
            "shoulders",
            "Жим гантелей сидя на наклонной скамье (75°)",
            "Seated Dumbbell Shoulder Press",
            "Передняя и средняя дельты, трицепсы",
            "Anterior & lateral deltoids, triceps brachii",
            "intermediate", "dumbbell", "qEwKCR5JCog",
            "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=700&auto=format&fit=crop&q=80",
            "Базовый строитель массивных 3D-плеч. Позволяет работать с естественной траекторией для каждого плечевого сустава.",
            "Classic heavy builder for 3D boulder shoulders, permitting a joint-friendly natural pressing path.",
            "1. Сядьте на скамью с почти вертикальной спинкой (75-80°).\n2. Поднимите гантели к уровню ушей, локти направлены вперед под углом 30°.\n3. Мощно выжмите гантели вверх по дуге.\n4. Опустите вес под контролем до уровня мочек ушей.",
            "1. Set bench to 75-80 degrees.\n2. Raise dumbbells to ear height with elbows tucked at 30 degrees.\n3. Press up in an arc meeting overhead.\n4. Lower under strict control to ear level.",
            "• Слишком сильный прогиб в пояснице\n• Соударение гантелей наверху с потерей напряжения",
            "• Hyperextending lower back arch\n• Clanging weights at top releasing tension",
            "Не разводите локти строго в стороны — держите их в плоскости лопатки (30° вперед).",
            "Keep elbows in scapular plane (angled slightly forward) to keep rotator cuffs safe.",
            "4 подхода по 8-10 повторений, отдых 90 сек",
            "4 sets of 8-10 reps, 90s rest"
        ),
        (
            "shoulders",
            "Тяга каната к лицу в кроссовере (Face Pulls)",
            "Cable Rope Face Pulls",
            "Задняя дельта, ротаторная манжета, ромбовидные мышцы",
            "Posterior deltoid, rotator cuff (infraspinatus, teres minor), rhomboids",
            "beginner", "cable", "rep-qVOkqgk",
            "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=700&auto=format&fit=crop&q=80",
            "Золотое упражнение для здоровья плечевых суставов, королевской осанки и мощных задних дельт.",
            "The holy grail posture and rear delt movement, bulletproofing rotator cuffs and scapular health.",
            "1. Закрепите канат на уровне глаз или чуть выше.\n2. Возьмитесь за концы каната хватом сверху или нейтральным.\n3. Потяните канат к переносице, разводя концы в стороны.\n4. В конечной точке разверните плечи наружу (позиция «двойной бицепс сзади»).\n5. Медленно верните вес в исходную точку.",
            "1. Attach rope at eye level.\n2. Grasp rope ends with overhand or neutral thumb-back grip.\n3. Pull rope to bridge of nose spreading ends apart.\n4. Externally rotate forearms up into a proud double-bicep pose.\n5. Control back slowly.",
            "• Тяга к шее вместо глаз\n• Использование чрезмерного веса с рывками корпусом",
            "• Pulling toward chest/neck instead of eyes\n• Using body sway and momentum",
            "Делайте паузу в 1-2 секунды на каждом повторении, фокусируясь на сведении лопаток и развороте предплечий.",
            "Hold a 1-2s squeeze at peak and think «thumbs back» to ignite rotator cuff fibers.",
            "3-4 подхода по 15-20 повторений, отдых 60 сек",
            "3-4 sets of 15-20 reps, 60s rest"
        ),
        (
            "arms",
            "Разгибание рук на верхнем блоке с канатом",
            "Cable Tricep Rope Pushdown",
            "Трицепс (латеральная и медиальная головки)",
            "Triceps brachii (lateral and medial heads)",
            "beginner", "cable", "vB5OHsJ3EME",
            "https://images.unsplash.com/photo-1581009146147-380026e6fb1c?w=700&auto=format&fit=crop&q=80",
            "Лучшее упражнение для формирования знаменитой «подковы» трицепса и мощного локаута.",
            "The premier movement for forging the horseshoe triceps shape and peak lockout power.",
            "1. Возьмитесь за канат, прижмите локти к ребрам.\n2. На выдохе разогните руки вниз.\n3. В нижней точке разведите концы каната в стороны вокруг бедер.\n4. Плавно согните руки до прямого угла в локтях.",
            "1. Grip rope handle, pin elbows flush to ribcage.\n2. Push downward forcefully flexing triceps.\n3. Flare rope ends outward around hips at full extension.\n4. Control eccentric back up to 90 degrees.",
            "• Выход локтей вперед и помощь корпусом\n• Подъем рук выше параллели предплечий",
            "• Drifting elbows forward or heaving chest down\n• Letting arms travel too high",
            "Локти должны быть неподвижными шарнирами. Всю работу выполняет исключительно трицепс.",
            "Treat your elbows like bolted hinges — strictly isolate the elbow joint.",
            "3-4 подхода по 12-15 повторений, отдых 60 сек",
            "3-4 sets of 12-15 reps, 60s rest"
        ),
        (
            "arms",
            "Молотковые сгибания с гантелями (Hammer Curls)",
            "Dumbbell Hammer Curls",
            "Плечевая мышца (брахиалис), плечелучевая, бицепс",
            "Brachialis, brachioradialis, biceps brachii",
            "beginner", "dumbbell", "zC3nLlEvin4",
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=700&auto=format&fit=crop&q=80",
            "Развивает брахиалис, который выталкивает бицепс наружу, делая руки визуально шире и мощнее.",
            "Targets the underlying brachialis which pushes biceps upward, creating dense arm thickness and grip strength.",
            "1. Встаньте прямо, гантели по бокам ладонями друг к другу (нейтральный хват).\n2. Прижмите локти к корпусу.\n3. На выдохе поднимите гантели к плечам, сохраняя нейтральный хват.\n4. Задержитесь на секунду и подконтрольно опустите.",
            "1. Stand tall holding dumbbells at sides palms facing each other (neutral grip).\n2. Pin elbows to flanks.\n3. Curl weights toward shoulders maintaining neutral palms.\n4. Squeeze peak contraction and lower with control.",
            "• Раскачивание телом и заброс веса инерцией\n• Разворот кистей (супинация)",
            "• Swinging hips and torso\n• Rotating wrists into supination",
            "Сжимайте рукояти гантелей как можно сильнее во время подъема — это взорвет предплечья.",
            "Crush the dumbbell handles as hard as possible to spike forearm neuromuscular drive.",
            "3-4 подхода по 10-12 повторений, отдых 60 сек",
            "3-4 sets of 10-12 reps, 60s rest"
        ),
        (
            "back",
            "Гиперэкстензия для спины и ягодиц",
            "45° Hyperextension (Back Extension)",
            "Разгибатели позвоночника (поясница), ягодицы, бицепс бедра",
            "Erector spinae, gluteus maximus, hamstrings",
            "beginner", "bodyweight", "ph3pddpKzzw",
            "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=700&auto=format&fit=crop&q=80",
            "Фундаментальное упражнение для здоровья поясничного отдела и стального мышечного корсета спины.",
            "Essential posterior chain movement for building lower back bulletproofing and glute endurance.",
            "1. Отрегулируйте упор тренажера чуть ниже костей таза.\n2. Скрестите руки на груди или за головой.\n3. На вдохе плавно наклонитесь вперед, растягивая заднюю цепь.\n4. На выдохе поднимитесь до образования прямой линии с ногами (без переразгибания).",
            "1. Adjust pad height right below anterior pelvic crest.\n2. Cross arms over chest.\n3. Inhale and hinge forward flexing at hips.\n4. Exhale and extend until body forms straight diagonal line.",
            "• Чрезмерное переразгибание назад «бананом» (компрессия позвонков)\n• Рывковый темп",
            "• Hyper-arching backward at top pinching lumbar discs\n• Jerking through motion",
            "В верхней точке сжимайте ягодицы, а не выгибайте поясницу — это защитит спину.",
            "Finish the movement by squeezing glutes hard rather than hyperextending lumbar spine.",
            "3 подхода по 12-15 повторений, отдых 60 сек",
            "3 sets of 12-15 reps, 60s rest"
        ),
        (
            "back",
            "Тяга Т-грифа с упором в грудь",
            "Chest-Supported T-Bar Row",
            "Широчайшие мышцы спины, ромбовидные, средняя часть трапеции",
            "Latissimus dorsi, rhomboids, mid traps, rear delts",
            "intermediate", "machine", "j3Igk5nyZE4",
            "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=700&auto=format&fit=crop&q=80",
            "Строит максимальную толщину середины спины, полностью исключая травмоопасную нагрузку на поясницу.",
            "Pure back thickness builder without axial spine stress, isolating lat and rhomboid contraction.",
            "1. Упритесь грудью в наклонную подушку тренажера.\n2. Возьмитесь за рукояти нейтральным или широким хватом.\n3. На выдохе потяните рукояти к низу груди, сводя лопатки.\n4. Плавно опустите вес, почувствовав растяжение широчайших.",
            "1. Rest chest firmly on supportive pad.\n2. Grasp handles with neutral or wide grip.\n3. Pull handles toward lower ribcage driving elbows back.\n4. Lower under control allowing scapulae to protract and stretch.",
            "• Отрыв груди от подушки тренажера при подъеме веса\n• Тяга только за счет сгибания бицепсов",
            "• Lifting chest off pad using lower back\n• Pulling solely through bicep bend",
            "Тяните локти назад за спину и держите грудь прижатой — это даст 100% изоляцию спины.",
            "Lead the drive with your elbows and keep chest anchored to pad throughout.",
            "4 подхода по 8-10 повторений, отдых 90 сек",
            "4 sets of 8-10 reps, 90s rest"
        )
    ]

    cur.executemany("""
    INSERT INTO exercises (
        category, name_ru, name_en, target_muscle_ru, target_muscle_en,
        difficulty, equipment, youtube_id, thumbnail_url,
        description_ru, description_en, technique_ru, technique_en,
        mistakes_ru, mistakes_en, coach_tip_ru, coach_tip_en,
        sets_reps_ru, sets_reps_en
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, exercises)


def seed_programs(cur):
    programs = [
        (
            "push-day",
            "День 'Push' (Жимовая тренировка)",
            "Push Day (Chest, Shoulders & Triceps)",
            "Средний уровень",
            "Intermediate",
            "50 минут",
            "Комплексная проработка всех толкающих мышц: грудь, плечи и трицепсы в одной тренировке.",
            "Complete upper-body pushing workout targeting chest, front/side delts, and triceps.",
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=700&auto=format&fit=crop&q=80",
            "1,2,7,8,10"
        ),
        (
            "pull-day",
            "День 'Pull' (Тяговая тренировка)",
            "Pull Day (Back, Rear Delts & Biceps)",
            "Средний уровень",
            "Intermediate",
            "50 минут",
            "Ударная программа на V-образную спину, массивные бицепсы и здоровую осанку.",
            "High-impact routine for a wide, dense back, peaked biceps, and bulletproof posture.",
            "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=700&auto=format&fit=crop&q=80",
            "4,5,6,9"
        ),
        (
            "legs-core",
            "День 'Legs & Core' (Ноги и Пресс)",
            "Legs & Core Blast",
            "Продвинутый",
            "Advanced",
            "55 минут",
            "Мощная тренировка квадрицепсов, бицепсов бедра, ягодиц и стального пресса.",
            "Maximal lower body hypertrophy combining heavy squats, hinge work, and hanging ab circuits.",
            "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=700&auto=format&fit=crop&q=80",
            "6,7,11,12"
        ),
        (
            "home-bodyweight",
            "Домашний Full Body (Без инвентаря)",
            "Home Full Body (Zero Equipment)",
            "Для всех уровней",
            "All Levels",
            "30 минут",
            "Идеальная быстрая тренировка дома или в поездке. Только ваш вес и взрывная энергия.",
            "Zero gear required: explosive calorie burn and muscular endurance anytime, anywhere.",
            "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=700&auto=format&fit=crop&q=80",
            "3,11,13,14"
        )
    ]

    cur.executemany("""
    INSERT INTO programs (
        slug, title_ru, title_en, level_ru, level_en, duration,
        description_ru, description_en, image_url, exercise_ids
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, programs)


class FitPulseRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=PUBLIC_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def guess_type(self, path):
        if str(path).endswith(".m4a"):
            return "audio/mp4"
        if str(path).endswith("manifest.json") or str(path).endswith(".webmanifest"):
            return "application/manifest+json"
        return super().guess_type(path)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/exercises":
            self.handle_get_exercises(parsed.query)
        elif path == "/favicon.ico":
            self.path = "/favicon.svg"
            super().do_GET()
        elif path.startswith("/api/exercises/"):
            exercise_id = path.split("/")[-1]
            self.handle_get_single_exercise(exercise_id)
        elif path == "/api/programs":
            self.handle_get_programs()
        elif path == "/api/custom-workouts":
            self.handle_get_custom_workouts()
        else:
            super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/custom-workouts":
            self.handle_post_custom_workout()
        else:
            self.send_error(404, "Endpoint not found")

    def send_json(self, data, status=200):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def handle_get_exercises(self, query_str):
        params = urllib.parse.parse_qs(query_str)
        category = params.get("category", [None])[0]
        difficulty = params.get("difficulty", [None])[0]
        equipment = params.get("equipment", [None])[0]

        query = "SELECT * FROM exercises WHERE 1=1"
        args = []

        if category and category != "all":
            query += " AND category = ?"
            args.append(category)
        if difficulty and difficulty != "all":
            query += " AND difficulty = ?"
            args.append(difficulty)
        if equipment and equipment != "all":
            query += " AND equipment = ?"
            args.append(equipment)

        query += " ORDER BY id ASC"

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute(query, args)
        rows = [dict(r) for r in cur.fetchall()]
        conn.close()

        self.send_json({"status": "success", "exercises": rows})

    def handle_get_single_exercise(self, ex_id):
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("SELECT * FROM exercises WHERE id = ?", (ex_id,))
        row = cur.fetchone()
        conn.close()

        if row:
            self.send_json({"status": "success", "exercise": dict(row)})
        else:
            self.send_json({"status": "error", "message": "Exercise not found"}, 404)

    def handle_get_programs(self):
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("SELECT * FROM programs ORDER BY id ASC")
        rows = [dict(r) for r in cur.fetchall()]
        conn.close()

        self.send_json({"status": "success", "programs": rows})

    def handle_get_custom_workouts(self):
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("SELECT * FROM custom_workouts ORDER BY id DESC")
        rows = []
        for r in cur.fetchall():
            d = dict(r)
            try:
                d["exercises"] = json.loads(d["exercises_json"])
            except Exception:
                d["exercises"] = []
            rows.append(d)
        conn.close()

        self.send_json({"status": "success", "workouts": rows})

    def handle_post_custom_workout(self):
        content_len = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_len)
        try:
            payload = json.loads(body.decode("utf-8"))
        except Exception:
            self.send_json({"status": "error", "message": "Invalid JSON"}, 400)
            return

        name = payload.get("name", "Моя тренировка")
        exercises = payload.get("exercises", [])

        import datetime
        now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")

        conn = sqlite3.connect(DB_PATH)
        cur = conn.cursor()
        cur.execute("""
        INSERT INTO custom_workouts (name, created_at, exercises_json)
        VALUES (?, ?, ?)
        """, (name, now_str, json.dumps(exercises, ensure_ascii=False)))
        conn.commit()
        w_id = cur.lastrowid
        conn.close()

        self.send_json({"status": "success", "workout_id": w_id, "created_at": now_str}, 201)


def main():
    init_db()
    ThreadingHTTPServer.allow_reuse_address = True
    server_address = ("0.0.0.0", PORT)
    httpd = ThreadingHTTPServer(server_address, FitPulseRequestHandler)
    print(f"⚡ FitPulse Platform running at http://localhost:{PORT}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down FitPulse server...")
        httpd.server_close()


if __name__ == "__main__":
    main()
