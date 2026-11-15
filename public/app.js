/**
 * FitPulse — Hardcore Athletic Platform
 * Biomechanics, Goggins & Laid Motivation, Built-in Gym Audio & Sports Nutrition Guide
 */

// Application State
// Safe storage helpers
function getStoredItem(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function setStoredItem(key, val) {
  try { localStorage.setItem(key, val); } catch (e) {}
}

let currentLang = getStoredItem('fitpulse_lang') || 'ru';
const fallbackExercises = [{"id": 1, "category": "chest", "name_ru": "Жим штанги лежа на горизонтальной скамье", "name_en": "Barbell Flat Bench Press", "target_muscle_ru": "Большая грудная мышца, передняя дельта, трицепс", "target_muscle_en": "Pectoralis major, anterior deltoid, triceps", "difficulty": "intermediate", "equipment": "barbell", "youtube_id": "4Y2ZdHCOXok", "thumbnail_url": "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&auto=format&fit=crop&q=80", "description_ru": "Фундаментальное базовое упражнение для построения мощной и массивной грудной клетки.", "description_en": "The quintessential compound movement for building maximum upper body pressing strength and chest mass.", "technique_ru": "1. Лягте на скамью, сведите лопатки вместе и плотно упритесь стопами в пол.\n2. Возьмите гриф хватом чуть шире плеч.\n3. Снимите штангу и плавно опустите ее к нижней части груди на вдохе.\n4. Мощно выжмите гриф вверх на выдохе, не разводя лопатки.", "technique_en": "1. Lie on the bench, retract your scapulae and plant your feet firmly on the floor.\n2. Grip the bar slightly wider than shoulder-width.\n3. Unrack and lower the bar under control to your lower-mid chest.\n4. Press back up explosively while keeping your shoulder blades pinched.", "mistakes_ru": "• Отрыв таза от скамьи\n• Разведение локтей под углом 90 градусов (риск травмы плеча)\n• Отскок штанги от грудной клетки", "mistakes_en": "• Flaring elbows at 90 degrees (strains rotator cuffs)\n• Bouncing the bar off the ribcage\n• Lifting glutes off the bench", "coach_tip_ru": "Сохраняйте угол в локтях около 60-75 градусов относительно корпуса и сжимайте гриф так, будто хотите его согнуть.", "coach_tip_en": "Keep your elbows tucked at roughly 60-75 degrees and squeeze the barbell hard as if trying to bend it.", "sets_reps_ru": "4 подхода по 6-10 повторений, отдых 90-120 сек", "sets_reps_en": "4 sets of 6-10 reps, 90-120s rest"}, {"id": 2, "category": "chest", "name_ru": "Жим гантелей на наклонной скамье (30°)", "name_en": "Incline Dumbbell Press (30°)", "target_muscle_ru": "Верхний отдел грудных мышц (ключичная часть), передняя дельта", "target_muscle_en": "Upper pectoral (clavicular head), anterior deltoid, triceps", "difficulty": "beginner", "equipment": "dumbbell", "youtube_id": "0G2_XV7slIg", "thumbnail_url": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=700&auto=format&fit=crop&q=80", "description_ru": "Акцентирует нагрузку на верхнюю треть груди, придавая ей объемный и наполненный вид.", "description_en": "Targets the upper chest fibers to create a full, athletic chest profile with greater range of motion.", "technique_ru": "1. Установите скамью под углом 30-45 градусов.\n2. Поднимите гантели к плечам, сведите лопатки.\n3. Выжмите гантели вверх по дуге, сводя их в верхней точке.\n4. Подконтрольно опустите гантели до ощущения растяжения в груди.", "technique_en": "1. Set bench angle to 30-45 degrees.\n2. Kick dumbbells up to shoulder level and retract shoulder blades.\n3. Press up in a gentle arc, bringing dumbbells close at the peak.\n4. Lower under control feeling a deep chest stretch.", "mistakes_ru": "• Слишком крутой угол скамьи (свыше 45° переносит нагрузку на плечи)\n• Соударение гантелей наверху", "mistakes_en": "• Incline set too high (>45° shifts load to front delts)\n• Clanging dumbbells at the top\n• Arching lower back excessively", "coach_tip_ru": "В верхней точке фокусируйтесь на сведении бицепсов к груди, а не просто на выпрямлении локтей.", "coach_tip_en": "At the top, focus on driving your inner biceps toward your chest rather than just locking your elbows.", "sets_reps_ru": "3-4 подхода по 8-12 повторений, отдых 90 сек", "sets_reps_en": "3-4 sets of 8-12 reps, 90s rest"}, {"id": 3, "category": "chest", "name_ru": "Классические отжимания от пола", "name_en": "Standard Push-Ups", "target_muscle_ru": "Грудные мышцы, трицепсы, мышцы кора (стабилизаторы)", "target_muscle_en": "Pectoralis major, triceps, core stabilizers, anterior deltoids", "difficulty": "beginner", "equipment": "bodyweight", "youtube_id": "IODxDxX7oi4", "thumbnail_url": "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=700&auto=format&fit=crop&q=80", "description_ru": "Золотой стандарт работы с собственным весом для развития груди и силы всего плечевого пояса.", "description_en": "The timeless gold standard bodyweight builder for chest, triceps, and functional anterior chain stability.", "technique_ru": "1. Примите упор лежа: руки шире плеч, тело составляет одну прямую линию.\n2. Напрягите пресс и ягодицы.\n3. Опускайтесь вниз до касания грудью пола (угол в локтях 45-60°).\n4. Мощно вытолкните себя вверх.", "technique_en": "1. Start in a high plank: hands slightly wider than shoulders, body in a rigid straight line.\n2. Brace glutes and abs tightly.\n3. Lower down until chest is an inch off the floor.\n4. Push back up decisively without sagging.", "mistakes_ru": "• Провисание поясницы вниз\n• Разведение локтей в стороны 'буквой Т'", "mistakes_en": "• Sagging hips and lower back hyperextension\n• Flaring elbows into a 'T' shape", "coach_tip_ru": "Представляйте, что вы отталкиваете пол от себя, а не просто поднимаете свое тело.", "coach_tip_en": "Cue yourself to push the earth away from you rather than just lifting your body.", "sets_reps_ru": "3-4 подхода по 15-20 повторений, отдых 60 сек", "sets_reps_en": "3-4 sets of 15-20 reps, 60s rest"}, {"id": 4, "category": "chest", "name_ru": "Сведение рук в кроссовере (Cable Flyes)", "name_en": "Cable Crossover Flyes", "target_muscle_ru": "Изолированная проработка груди, внутренняя и нижняя части", "target_muscle_en": "Pectoralis major (sternal & inner fibers), serratus anterior", "difficulty": "intermediate", "equipment": "cable", "youtube_id": "taI4XduLpBe", "thumbnail_url": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&auto=format&fit=crop&q=80", "description_ru": "Обеспечивает постоянное мышечное натяжение по всей амплитуде движения и пиковое сокращение.", "description_en": "Maintains continuous tension throughout the entire arc of motion for skin-tearing chest pump and peak contraction.", "technique_ru": "1. Возьмитесь за рукоятки верхних или средних блоков, шагните вперед.\n2. Слегка согните локти и зафиксируйте этот угол.\n3. На выдохе плавно сведите руки перед собой.\n4. Задержитесь на 1 секунду в точке пикового сокращения.", "technique_en": "1. Grab D-handles from cables, take a staggered step forward.\n2. Keep a soft bend in elbows and lock joint angle in place.\n3. Bring hands together in a hugging motion on exhale.\n4. Hold peak squeeze for a 1-second pause.", "mistakes_ru": "• Превращение сведения в жим (сгибание и разгибание локтей)\n• Раскачивание корпусом", "mistakes_en": "• Bending elbows during movement turning fly into press\n• Using momentum and swinging the torso", "coach_tip_ru": "Движение должно напоминать обнимание огромного дерева — сохраняйте постоянный радиус рук.", "coach_tip_en": "Imagine you are hugging a giant barrel or redwood tree to keep the arc constant.", "sets_reps_ru": "3-4 подхода по 12-15 повторений, отдых 60 сек", "sets_reps_en": "3-4 sets of 12-15 reps, 60s rest"}, {"id": 5, "category": "back", "name_ru": "Подтягивания на турнике широким хватом", "name_en": "Wide-Grip Pull-Ups", "target_muscle_ru": "Широчайшие мышцы спины, бицепс, трапеция, ромбовидные", "target_muscle_en": "Latissimus dorsi, biceps brachii, rhomboids, rear deltoids", "difficulty": "intermediate", "equipment": "bodyweight", "youtube_id": "eGo4IYlbE5g", "thumbnail_url": "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=700&auto=format&fit=crop&q=80", "description_ru": "Лучшее упражнение для создания V-образного силуэта и мощной ширины спины.", "description_en": "The undisputed king of upper body pulling movements for creating an imposing V-taper aesthetic.", "technique_ru": "1. Возьмитесь за перекладину хватом шире плеч.\n2. Полностью повисните, расправив широчайшие.\n3. На выдохе потянитесь грудью к перекладине за счет сведения лопаток вниз.\n4. Подконтрольно вернитесь в исходное положение.", "technique_en": "1. Hang from the bar with palms facing away, grip wider than shoulders.\n2. Initiate the pull by depressing scapulae down and back.\n3. Drive elbows down toward your back pockets until chin clears bar.\n4. Lower under complete control.", "mistakes_ru": "• Рывки ногами и раскачивание (киппинг)\n• Неполная амплитуда (подтягивание только до глаз)", "mistakes_en": "• Excessive swinging and kipping from hips\n• Half-reps without full extension at the bottom", "coach_tip_ru": "Думайте не о том, чтобы подтянуть себя руками, а о том, чтобы направить локти к ребрам.", "coach_tip_en": "Focus on driving your elbows down toward your hip pockets rather than pulling with your arms.", "sets_reps_ru": "3-4 подхода на максимум (8-12 повторений), отдых 90 сек", "sets_reps_en": "3-4 sets to near-failure (8-12 reps), 90s rest"}, {"id": 6, "category": "back", "name_ru": "Тяга штанги в наклоне к поясу", "name_en": "Barbell Bent-Over Row", "target_muscle_ru": "Вся спина: широчайшие, трапеции, ромбовидные, разгибатели", "target_muscle_en": "Latissimus dorsi, rhomboids, middle & lower traps, erector spinae", "difficulty": "intermediate", "equipment": "barbell", "youtube_id": "G8l_8chR5BE", "thumbnail_url": "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=700&auto=format&fit=crop&q=80", "description_ru": "Строит невероятную плотность и толщину спины, укрепляя мышечный корсет позвоночника.", "description_en": "Unrivaled builder of back thickness, scapular retractors, and posterior chain isometric endurance.", "technique_ru": "1. Ноги на ширине плеч, наклонитесь вперед под углом 45° с прямой спиной.\n2. Гриф скользит вдоль бедер.\n3. На выдохе потяните штангу к низу живота, прижимая локти к бокам.\n4. В верхней точке максимально сожмите лопатки.", "technique_en": "1. Feet shoulder-width apart, hinge hips back keeping spine neutral at ~45°.\n2. Let barbell hang in front of shins.\n3. Pull the bar into lower abdomen driving elbows rearward.\n4. Squeeze shoulder blades together firmly at the top.", "mistakes_ru": "• Округление поясничного отдела (опасно для дисков!)\n• Подъем корпуса во время тяги за счет инерции", "mistakes_en": "• Rounding lower back under load\n• Standing up too upright using momentum to jerk weight", "coach_tip_ru": "Держите грудь расправленной ('колесом'), а шею нейтральной, глядя в пол в метре перед собой.", "coach_tip_en": "Keep chest proudly up and maintain a neutral neck looking roughly 4-5 feet in front of you.", "sets_reps_ru": "4 подхода по 8-10 повторений, отдых 90 сек", "sets_reps_en": "4 sets of 8-10 reps, 90s rest"}, {"id": 7, "category": "back", "name_ru": "Тяга верхнего блока к груди", "name_en": "Lat Pulldown", "target_muscle_ru": "Широчайшие мышцы спины, большая круглая, бицепс", "target_muscle_en": "Latissimus dorsi, teres major, biceps, lower traps", "difficulty": "beginner", "equipment": "cable", "youtube_id": "CAwf7n6Luuc", "thumbnail_url": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&auto=format&fit=crop&q=80", "description_ru": "Отличная альтернатива подтягиваниям, позволяющая филигранно дозировать нагрузку и чувствовать спину.", "description_en": "A prime vertical pulling exercise enabling precise load progression and deep lat isolation.", "technique_ru": "1. Отрегулируйте валик для коленей, возьмитесь широким хватом.\n2. Слегка отклоните корпус назад (на 10-15°).\n3. Потяните рукоять к верхней части грудины.\n4. Плавно верните трос в исходную точку.", "technique_en": "1. Secure knees beneath pads and grip handle slightly wider than shoulders.\n2. Lean back slightly (~15 degrees).\n3. Pull bar down toward your collarbone while opening your chest.\n4. Smoothly control the weight back up.", "mistakes_ru": "• Сильное отклонение назад (превращение в горизонтальную тягу)\n• Тяга за голову (травмирует плечевые суставы)", "mistakes_en": "• Excessive backward layback turning pull into a row\n• Pulling behind the neck which stresses rotator cuff", "coach_tip_ru": "Используйте 'обезьяний хват' (без участия большого пальца) для выключения предплечий из работы.", "coach_tip_en": "Try a thumbless grip to minimize forearm and bicep involvement and maximize lat recruitment.", "sets_reps_ru": "3-4 подхода по 10-12 повторений, отдых 60-75 сек", "sets_reps_en": "3-4 sets of 10-12 reps, 60-75s rest"}, {"id": 8, "category": "legs", "name_ru": "Классические приседания со штангой на плечах", "name_en": "Barbell Back Squat", "target_muscle_ru": "Квадрицепсы, ягодичные мышцы, бицепс бедра, кор", "target_muscle_en": "Quadriceps, gluteus maximus, hamstrings, adductors, core", "difficulty": "intermediate", "equipment": "barbell", "youtube_id": "ultWZbUMPL8", "thumbnail_url": "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=700&auto=format&fit=crop&q=80", "description_ru": "Главное упражнение для ног и всего тела, стимулирующее мощный анаболический отклик.", "description_en": "The king of leg development and full-body athletic power, driving maximal strength and hormonal stimulus.", "technique_ru": "1. Разместите гриф на трапециях, стопы на ширине плеч, носки чуть в стороны.\n2. Сделайте глубокий вдох, напрягите пресс.\n3. Отводя таз назад и сгибая колени, опуститесь минимум до параллели бедер с полом.\n4. Мощно встаньте, толкаясь всей стопой.", "technique_en": "1. Position bar on upper traps, feet shoulder-width apart with toes angled out ~20°.\n2. Take a deep diaphragmatic breath into abdomen.\n3. Hinge hips back and bend knees, sinking down to at least parallel depth.\n4. Drive aggressively upward through mid-foot.", "mistakes_ru": "• Завал коленей внутрь при подъеме\n• 'Клевок' тазом в нижней точке (округление поясницы)\n• Отрыв пяток от пола", "mistakes_en": "• Knees caving inwards (valgus collapse)\n• Butt wink / lower back flexion at the bottom\n• Heels lifting off the floor", "coach_tip_ru": "Представляйте, что стопами вы пытаетесь разорвать пол в стороны — это сразу включит ягодицы.", "coach_tip_en": "Create 'external torque' by imagining you are spreading the floor apart with your feet.", "sets_reps_ru": "4 подхода по 6-8 повторений, отдых 120 сек", "sets_reps_en": "4 sets of 6-8 reps, 120s rest"}, {"id": 9, "category": "legs", "name_ru": "Румынская становая тяга с гантелями/штангой", "name_en": "Romanian Deadlift (RDL)", "target_muscle_ru": "Бицепс бедра (задняя поверхность), ягодичные, разгибатели спины", "target_muscle_en": "Hamstrings, gluteus maximus, erector spinae, forearms", "difficulty": "intermediate", "equipment": "dumbbell", "youtube_id": "jEy_czb3RKA", "thumbnail_url": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=700&auto=format&fit=crop&q=80", "description_ru": "Эталонное движение для проработки задней мышечной цепи и идеальной формы ягодиц.", "description_en": "The gold standard hinge movement for targeting hamstrings, glute hypertrophy, and posture.", "technique_ru": "1. Встаньте прямо, удерживая вес перед бедрами.\n2. Колени слегка согнуты и зафиксированы.\n3. Отводите таз назад, ведя снаряд строго вдоль ног до середины голени.\n4. Напряжением ягодиц вернитесь в исходное положение.", "technique_en": "1. Stand tall holding weight in front of thighs with slight soft knee bend.\n2. Push hips directly backward, sliding weights along shins.\n3. Lower until you feel maximum stretch across hamstrings.\n4. Squeeze glutes hard to snap hips forward to neutral.", "mistakes_ru": "• Сгибание коленей как в приседе (нагрузка уходит с бицепса бедра)\n• Сгорбленная спина", "mistakes_en": "• Squatting the weight down rather than hinging at hips\n• Rounding the thoracic and lumbar spine", "coach_tip_ru": "Движение идет от таза: представьте, что сзади вас стена, и вы хотите коснуться ее ягодицами.", "coach_tip_en": "Think of reaching back to touch an imaginary wall behind you with your glutes on every rep.", "sets_reps_ru": "4 подхода по 10-12 повторений, отдых 90 сек", "sets_reps_en": "4 sets of 10-12 reps, 90s rest"}, {"id": 10, "category": "legs", "name_ru": "Выпады с гантелями в руках", "name_en": "Walking / Static Dumbbell Lunges", "target_muscle_ru": "Квадрицепсы, ягодицы, внутренняя поверхность бедра, баланс", "target_muscle_en": "Quadriceps, glutes, hamstrings, stabilizers & hip adductors", "difficulty": "beginner", "equipment": "dumbbell", "youtube_id": "D7KaRcUTQeE", "thumbnail_url": "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=700&auto=format&fit=crop&q=80", "description_ru": "Унилатеральное упражнение, устраняющее мышечный дисбаланс и укрепляющее стабилизаторы таза.", "description_en": "Unilateral powerhouse exercise that corrects strength asymmetries and carves out glute-quad separation.", "technique_ru": "1. Возьмите гантели по бокам, сделайте широкий шаг вперед.\n2. Опуститесь вниз так, чтобы оба колена образовали угол 90°.\n3. Заднее колено едва касается пола.\n4. Оттолкнитесь пяткой передней ноги и вернитесь назад.", "technique_en": "1. Hold dumbbells at sides with tall posture, take a long forward step.\n2. Descend smoothly until both knees bend to approximately 90 degrees.\n3. Hover trailing knee barely above floor.\n4. Drive through front heel to step back or walk forward.", "mistakes_ru": "• Шаг слишком короткий (колено выходит далеко за носок)\n• Завал корпуса вперед", "mistakes_en": "• Step too short causing extreme knee shear over toes\n• Slouching shoulders forward losing spine brace", "coach_tip_ru": "Для большего акцента на ягодицы слегка наклоните корпус вперед на 15 градусов.", "coach_tip_en": "Lean torso forward slightly (~15 degrees) over the lead thigh to dramatically boost glute activation.", "sets_reps_ru": "3 подхода по 10-12 повторений на каждую ногу, отдых 60 сек", "sets_reps_en": "3 sets of 10-12 reps per leg, 60s rest"}, {"id": 11, "category": "shoulders", "name_ru": "Армейский жим штанги стоя (Overhead Press)", "name_en": "Standing Overhead Press (OHP)", "target_muscle_ru": "Передняя и средняя дельты, трицепсы, трапеция, кора", "target_muscle_en": "Anterior & lateral deltoids, triceps brachii, upper traps, core", "difficulty": "intermediate", "equipment": "barbell", "youtube_id": "2yjwXTZQDDI", "thumbnail_url": "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=700&auto=format&fit=crop&q=80", "description_ru": "Истинный тест силы верхней части тела, формирующий широкие и массивные плечи.", "description_en": "The ultimate test of vertical pressing strength and shoulder girdle integrity.", "technique_ru": "1. Возьмите гриф на уровне ключиц хватом на ширине плеч.\n2. Сожмите ягодицы и пресс для монолитной стойки.\n3. Выжмите штангу строго вертикально над головой.\n4. В верхней точке зафиксируйте руки на одной линии с ушами.", "technique_en": "1. Rest bar across anterior deltoids and collarbone, grip shoulder-width.\n2. Tighten glutes, quads, and abdominal wall.\n3. Press bar straight up, pulling chin back slightly to clear path.\n4. Lockout barbell directly overhead inline with spine.", "mistakes_ru": "• Чрезмерный прогиб в пояснице (опасно для позвоночника!)\n• Жим штанги по дуге вперед, а не вверх", "mistakes_en": "• Excessive lumbar hyperextension (leaning back too far)\n• Pushing bar forward away from center of gravity", "coach_tip_ru": "Сожмите ягодицы изо всех сил — это мгновенно снимет нежелательное давление с поясницы.", "coach_tip_en": "Squeeze your glutes as hard as possible throughout to lock your pelvis and protect your lower back.", "sets_reps_ru": "4 подхода по 6-8 повторений, отдых 90-120 сек", "sets_reps_en": "4 sets of 6-8 reps, 90-120s rest"}, {"id": 12, "category": "shoulders", "name_ru": "Махи гантелями через стороны стоя", "name_en": "Dumbbell Lateral Raises", "target_muscle_ru": "Средняя (боковая) дельтовидная мышца", "target_muscle_en": "Lateral (medial) deltoid, supraspinatus", "difficulty": "beginner", "equipment": "dumbbell", "youtube_id": "3VcKaXpzqRo", "thumbnail_url": "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=700&auto=format&fit=crop&q=80", "description_ru": "Ключевое изолированное упражнение для визуального расширения плеч и 'пушечных' дельт.", "description_en": "The premier isolation exercise for building rounded, 3D cap-like shoulder width.", "technique_ru": "1. Держите гантели по бокам, слегка согнув локти.\n2. На выдохе поднимите руки через стороны до уровня параллели с полом.\n3. Ведущая точка — ваши локти, а не кисти.\n4. Медленно опустите вес за 2 секунды.", "technique_en": "1. Hold dumbbells at sides with a slight soft bend in elbows.\n2. Raise arms out laterally until elbows align with shoulder height.\n3. Lead the ascent with your elbows, not your wrists.\n4. Lower down with a disciplined 2-second negative.", "mistakes_ru": "• Рывки телом и подбрасывание веса (читинг)\n• Подъем кистей выше локтей (включает трапецию)", "mistakes_en": "• Using body swing and momentum to heave heavy dumbbells\n• Raising wrists higher than elbows", "coach_tip_ru": "Представьте, что в руках вы держите кувшины с водой и в верхней точке слегка выливаете воду из них.", "coach_tip_en": "Pour the pitchers: slightly turn pinkies upward at peak to maximize lateral head isolation.", "sets_reps_ru": "4 подхода по 12-15 повторений, отдых 60 сек", "sets_reps_en": "4 sets of 12-15 reps, 60s rest"}, {"id": 13, "category": "arms", "name_ru": "Подъем штанги на бицепс стоя", "name_en": "Standing Barbell Bicep Curl", "target_muscle_ru": "Двуглавая мышца плеча (бицепс), плечелучевая мышца", "target_muscle_en": "Biceps brachii (long & short heads), brachialis, brachioradialis", "difficulty": "beginner", "equipment": "barbell", "youtube_id": "kwG2ipFRgfo", "thumbnail_url": "https://images.unsplash.com/photo-1581009146147-380026e6fb1c?w=700&auto=format&fit=crop&q=80", "description_ru": "Классика бодибилдинга для наращивания массивного пика и объема бицепсов.", "description_en": "The undisputed classic staple for building thick biceps and sleeve-stretching arm circumference.", "technique_ru": "1. Встаньте ровно, гриф в руках хватом снизу на ширине плеч.\n2. Локти прижаты к бокам и неподвижны.\n3. Сгибая руки, поднимите штангу к уровню груди.\n4. Сожмите бицепс вверху на 1 секунду и плавно опустите.", "technique_en": "1. Stand erect holding bar with underhand grip at shoulder-width.\n2. Pin elbows to ribcage and lock them into place.\n3. Curl bar upward toward chest by flexing biceps.\n4. Squeeze biceps hard at the peak before controlling the eccentric.", "mistakes_ru": "• Вывод локтей вперед во время подъема\n• Раскачивание корпусом назад (читинг)", "mistakes_en": "• Shifting elbows forward taking tension off biceps\n• Leaning back and swinging hips to hoist the load", "coach_tip_ru": "Прижмите локти к корпусу и не позволяйте им смещаться — только чистая работа мышц.", "coach_tip_en": "Glue your elbows to your sides: treat them like a fixed hinge for true bicep isolation.", "sets_reps_ru": "3-4 подхода по 10-12 повторений, отдых 60 сек", "sets_reps_en": "3-4 sets of 10-12 reps, 60s rest"}, {"id": 14, "category": "arms", "name_ru": "Французский жим лежа со штангой (Skull Crushers)", "name_en": "Lying Triceps Extension (Skull Crushers)", "target_muscle_ru": "Все три головки трицепса (особенно длинная головка)", "target_muscle_en": "Triceps brachii (long, lateral, and medial heads)", "difficulty": "intermediate", "equipment": "barbell", "youtube_id": "d_KZxkH_toI", "thumbnail_url": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&auto=format&fit=crop&q=80", "description_ru": "Создает 2/3 объема руки за счет глубокой растяжки и пиковой нагрузки на трицепс.", "description_en": "Supercharges the triceps by isolating the long head through an unmatched stretched position.", "technique_ru": "1. Лягте на скамью, удерживая EZ-гриф на вытянутых руках.\n2. Слегка отклоните плечи назад от вертикали (на 10-15°).\n3. Сгибая только локти, опустите гриф к макушке или за голову.\n4. Мощно разогните руки обратно.", "technique_en": "1. Lie on flat bench holding EZ-curl bar above chest with arms extended.\n2. Angle upper arms back ~15° from vertical to maintain constant tension.\n3. Bend at elbows to lower bar smoothly to forehead or just behind crown.\n4. Extend elbows fully back to starting angle.", "mistakes_ru": "• Разведение локтей в стороны\n• Движение в плечевом суставе вместо локтевого", "mistakes_en": "• Flaring elbows wide apart stressing connective tissue\n• Moving shoulders rather than isolating the elbow hinge", "coach_tip_ru": "Опускайте штангу чуть за голову, а не ко лбу — это увеличит растяжение длинной головки трицепса.", "coach_tip_en": "Lower the weight slightly beyond the top of your head to keep continuous tension on the long head.", "sets_reps_ru": "3-4 подхода по 10-12 повторений, отдых 60-75 сек", "sets_reps_en": "3-4 sets of 10-12 reps, 60-75s rest"}, {"id": 15, "category": "core", "name_ru": "Планка на предплечьях (Elbow Plank)", "name_en": "Forearm Plank", "target_muscle_ru": "Поперечная мышца живота, прямая мышца, стабилизаторы кора", "target_muscle_en": "Transverse abdominis, rectus abdominis, glutes, core stability", "difficulty": "beginner", "equipment": "bodyweight", "youtube_id": "ASdvN_XEl_c", "thumbnail_url": "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=700&auto=format&fit=crop&q=80", "description_ru": "Изометрический фундамент крепкого пресса и защиты поясницы от болей и травм.", "description_en": "The definitive isometric pillar builder for abdominal endurance and lumbar resilience.", "technique_ru": "1. Встаньте в упор на предплечья, локти строго под плечами.\n2. Ноги прямые, стопы вместе.\n3. Подкрутите таз, напрягите ягодицы и втяните живот.\n4. Удерживайте тело единой струной, ровно дыша.", "technique_en": "1. Support bodyweight on forearms with elbows directly under shoulders.\n2. Extend legs back, feet together.\n3. Tuck pelvis into posterior tilt, squeeze glutes, and draw navel in.\n4. Hold the rigid bridge without letting hips drop or rise.", "mistakes_ru": "• Провисание таза вниз к полу\n• Задирание ягодиц вверх пирамидкой\n• Задержка дыхания", "mistakes_en": "• Sagging lower back stressing lumbar vertebrae\n• Piking hips high into the air\n• Holding your breath", "coach_tip_ru": "Не просто висите в планке: активно подтягивайте локти к носкам, создавая мощное напряжение.", "coach_tip_en": "Perform an 'active RKC plank': actively drag your elbows toward your toes to spike ab tension.", "sets_reps_ru": "3 подхода по 45-60 секунд, отдых 45 сек", "sets_reps_en": "3 sets of 45-60 seconds, 45s rest"}, {"id": 16, "category": "core", "name_ru": "Подъем ног в висе на перекладине", "name_en": "Hanging Leg / Knee Raises", "target_muscle_ru": "Нижняя часть пресса, подвздошно-поясничные мышцы, хват", "target_muscle_en": "Rectus abdominis (lower emphasis), hip flexors, obliques, grip", "difficulty": "intermediate", "equipment": "bodyweight", "youtube_id": "Pr1ieGZ5tkQ", "thumbnail_url": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=700&auto=format&fit=crop&q=80", "description_ru": "Одно из самых мощных упражнений для рельефных кубиков и глубоких мышц живота.", "description_en": "High-impact calisthenics movement that carves razor-sharp abdominal definition.", "technique_ru": "1. Повисните на турнике на прямых руках.\n2. Без раскачки, за счет пресса поднимите прямые или согнутые ноги.\n3. Подкрутите таз вперед в верхней точке.\n4. Медленно опустите ноги вниз.", "technique_en": "1. Hang from a pull-up bar with an overhand grip.\n2. Without swinging, contract abs to raise straight legs or knees.\n3. Curl pelvis upward toward sternum at the peak.\n4. Lower under strict control resisting gravity.", "mistakes_ru": "• Использование маха ногами и раскачки\n• Подъем ног только за счет сгибателей бедра без скручивания таза", "mistakes_en": "• Relying on momentum and body swing\n• Lifting legs with hip flexors alone without curling pelvis", "coach_tip_ru": "Задача — не просто поднять ноги, а подкрутить таз к груди, как при обычном скручивании.", "coach_tip_en": "The magic happens when your pelvis rolls up toward your ribs: curl your hips, don't just lift legs.", "sets_reps_ru": "3-4 подхода по 12-15 повторений, отдых 60 сек", "sets_reps_en": "3-4 sets of 12-15 reps, 60s rest"}, {"id": 17, "category": "cardio", "name_ru": "Бёрпи (Burpees)", "name_en": "Full Body Burpees", "target_muscle_ru": "Все тело: сердечно-сосудистая система, ноги, грудь, кор", "target_muscle_en": "Full body cardiovascular endurance, quads, chest, shoulders", "difficulty": "intermediate", "equipment": "bodyweight", "youtube_id": "dZgVxmf6jkA", "thumbnail_url": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&auto=format&fit=crop&q=80", "description_ru": "Взрывное функциональное упражнение для сжигания калорий и развития выносливости.", "description_en": "The ultimate explosive conditioning drill for torching fat, boosting VO2 max, and grit.", "technique_ru": "1. Из положения стоя присядьте и упритесь ладонями в пол.\n2. В прыжке выбросьте ноги назад в упор лежа и коснитесь грудью пола.\n3. Отожмитесь, подтяните ноги к рукам.\n4. Мощно выпрыгните вверх с хлопком над головой.", "technique_en": "1. From standing, drop down placing hands flat on floor.\n2. Kick feet back into plank and touch chest to floor.\n3. Push up, snap feet forward outside hands.\n4. Explode vertically into the air clapping hands overhead.", "mistakes_ru": "• Приземление на прямые ноги (ударная нагрузка на суставы)\n• Прогиб поясницы при падении на пол", "mistakes_en": "• Landing with locked stiff knees\n• Hyperextending lower back when dropping to floor", "coach_tip_ru": "Сохраняйте ритмичное дыхание: вдох при падении вниз, мощный выдох при взрывном прыжке.", "coach_tip_en": "Establish a smooth breathing rhythm: inhale on the descent, exhale with force on the jump.", "sets_reps_ru": "3-4 подхода по 15 повторений или интервалы 40/20 сек", "sets_reps_en": "3-4 sets of 15 reps or 40s on / 20s rest"}, {"id": 18, "category": "stretch", "name_ru": "Растяжка задней поверхности бедра и спины", "name_en": "Seated Hamstring & Back Stretch", "target_muscle_ru": "Подколенные сухожилия, поясница, икроножные мышцы", "target_muscle_en": "Hamstrings, lower back, calves, thoracic spine", "difficulty": "beginner", "equipment": "bodyweight", "youtube_id": "g_tea8ZNk5A", "thumbnail_url": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&auto=format&fit=crop&q=80", "description_ru": "Снимает спазмы и усталость после тяжелых приседаний и тяг, восстанавливает гибкость.", "description_en": "Decompresses the posterior chain, reduces post-workout soreness, and unlocks mobility.", "technique_ru": "1. Сядьте на коврик с выпрямленными ногами.\n2. Вытяните позвоночник вверх на вдохе.\n3. На выдохе плавно наклоняйтесь вперед от тазобедренных суставов к стопам.\n4. Удерживайте мягкое натяжение 30-45 секунд.", "technique_en": "1. Sit on mat with legs extended straight in front of you.\n2. Inhale deeply lengthening your spine.\n3. Exhale and hinge from hips reaching forward toward feet.\n4. Breathe gently into the stretch for 30-45 seconds.", "mistakes_ru": "• Рывковые движения\n• Сгибание только в шее вместо тазобедренного наклона", "mistakes_en": "• Aggressive bouncing\n• Collapsing into the neck rather than reaching with the chest", "coach_tip_ru": "Не тянитесь с силой: расслабляйтесь на каждом выдохе, позволяя мышцам удлиниться естественно.", "coach_tip_en": "Never force range: relax deeper on every exhale and let gravity guide your stretch.", "sets_reps_ru": "3 удержания по 30-45 секунд", "sets_reps_en": "3 holds of 30-45 seconds"}];
const fallbackPrograms = [{"id": 1, "slug": "push-day", "title_ru": "День 'Push' (Жимовая тренировка)", "title_en": "Push Day (Chest, Shoulders & Triceps)", "level_ru": "Средний уровень", "level_en": "Intermediate", "duration": "50 минут", "description_ru": "Комплексная проработка всех толкающих мышц: грудь, плечи и трицепсы в одной тренировке.", "description_en": "Complete upper-body pushing workout targeting chest, front/side delts, and triceps.", "image_url": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=700&auto=format&fit=crop&q=80", "exercise_ids": "1,2,7,8,10"}, {"id": 2, "slug": "pull-day", "title_ru": "День 'Pull' (Тяговая тренировка)", "title_en": "Pull Day (Back, Rear Delts & Biceps)", "level_ru": "Средний уровень", "level_en": "Intermediate", "duration": "50 минут", "description_ru": "Ударная программа на V-образную спину, массивные бицепсы и здоровую осанку.", "description_en": "High-impact routine for a wide, dense back, peaked biceps, and bulletproof posture.", "image_url": "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=700&auto=format&fit=crop&q=80", "exercise_ids": "4,5,6,9"}, {"id": 3, "slug": "legs-core", "title_ru": "День 'Legs & Core' (Ноги и Пресс)", "title_en": "Legs & Core Blast", "level_ru": "Продвинутый", "level_en": "Advanced", "duration": "55 минут", "description_ru": "Мощная тренировка квадрицепсов, бицепсов бедра, ягодиц и стального пресса.", "description_en": "Maximal lower body hypertrophy combining heavy squats, hinge work, and hanging ab circuits.", "image_url": "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=700&auto=format&fit=crop&q=80", "exercise_ids": "6,7,11,12"}, {"id": 4, "slug": "home-bodyweight", "title_ru": "Домашний Full Body (Без инвентаря)", "title_en": "Home Full Body (Zero Equipment)", "level_ru": "Для всех уровней", "level_en": "All Levels", "duration": "30 минут", "description_ru": "Идеальная быстрая тренировка дома или в поездке. Только ваш вес и взрывная энергия.", "description_en": "Zero gear required: explosive calorie burn and muscular endurance anytime, anywhere.", "image_url": "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=700&auto=format&fit=crop&q=80", "exercise_ids": "3,11,13,14"}];

let allExercises = [...fallbackExercises];
let allPrograms = [...fallbackPrograms];
let myRoutine = [];
let currentCategory = 'all';
let selectedEquipment = 'all';
let selectedDifficulty = 'all';
let searchQuery = '';
let activeModalExercise = null;
let currentNutritionCategory = 'all';

// Rest Timer State
let timerTotalSeconds = 90;
let timerRemainingSeconds = 90;
let timerInterval = null;
let isTimerRunning = false;

// Audio Synth Workout Player State
let audioCtx = null;
let musicInterval = null;
let isMusicPlaying = false;
let currentTrackIndex = 0;
let musicVolume = 0.7;

// Tracks Configuration (User Apple Music Playlist)
const gymTracks = [
  {
    "id": 1,
    "title": "Outside (feat. Ellie Goulding)",
    "artist": "Calvin Harris",
    "src": "/audio/track_1.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/da/50/cc/da50cc80-3515-a38d-369b-0d700ffd249d/886444820448.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 2,
    "title": "Sweet but Psycho",
    "artist": "Ava Max",
    "src": "/audio/track_2.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/82/96/33/829633d2-e11f-6f2b-3f33-d4e205ff15df/075679872401.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 3,
    "title": "Beautiful",
    "artist": "Eminem",
    "src": "/audio/track_3.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ec/6f/8d/ec6f8d2c-d9a4-7a06-2eba-999c6aefa46e/00602527307756.rgb.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 4,
    "title": "Firework",
    "artist": "Katy Perry",
    "src": "/audio/track_4.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/cf/3a/a3/cf3aa3ef-731b-6b77-1277-eaa9975ee27e/13UABIM57790.rgb.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 5,
    "title": "How Deep Is Your Love",
    "artist": "Calvin Harris, Disciples",
    "src": "/audio/track_5.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/04/5c/85/045c85d9-94cb-a9c7-f39b-aa5b7e803c04/dj.dkdebfmh.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 6,
    "title": "Supermassive Black Hole",
    "artist": "Muse",
    "src": "/audio/track_6.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/4a/c1/5d/4ac15dc9-2ae6-1d5b-3add-43bae227f941/825646095452.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 7,
    "title": "Can't Hold Us (feat. Ray Dalton)",
    "artist": "Macklemore & Ryan Lewis",
    "src": "/audio/track_7.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5e/5f/81/5e5f81c7-849e-63f6-6ffd-8801145bfd97/707541525398.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 8,
    "title": "Walk",
    "artist": "Kwabs",
    "src": "/audio/track_8.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/70/d4/8b/70d48bb9-d70e-84f6-dd69-8f135376b160/825646138074.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 9,
    "title": "Believer",
    "artist": "Imagine Dragons",
    "src": "/audio/track_9.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/11/7a/b8/117ab805-6811-8929-18b9-0fad7baf0c25/17UMGIM98210.rgb.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 10,
    "title": "Remember the Name (feat. Styles of Beyond)",
    "artist": "Fort Minor",
    "src": "/audio/track_10.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e8/e3/fd/e8e3fd40-94e1-5637-01fc-f852a24a61ee/093624992066.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 11,
    "title": "White Mustang",
    "artist": "Lana Del Rey",
    "src": "/audio/track_11.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/fc/d3/81/fcd381c9-451f-0917-da01-06678a92b85c/17UMGIM90308.rgb.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 12,
    "title": "Poker Face",
    "artist": "Lady Gaga",
    "src": "/audio/track_12.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1b/98/88/1b9888da-6a1f-bff0-ec03-518f445019f6/19UMGIM73435.rgb.jpg/600x600bb.jpg",
    "duration_str": "Full",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 13,
    "title": "Ла-ла-ла",
    "artist": "Жанна Фриске",
    "src": "/audio/track_13.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/38/94/d1/3894d135-688a-2d2e-3f38-8913412bbfbe/cover.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 14,
    "title": "Чубина",
    "artist": "East Duo",
    "src": "/audio/track_14.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d9/28/d3/d928d3f2-4fda-2fcd-0cbf-9cffb209961e/26421404-8302-48e5-925a-7e5c6614499d.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  },
  {
    "id": 15,
    "title": "La Cheyenne",
    "artist": "El De Las R's",
    "src": "/audio/track_15.m4a",
    "artwork": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d4/05/44/d4054457-2882-b281-d1f6-1fd14214d6be/26UMGIM98418.rgb.jpg/600x600bb.jpg",
    "duration_str": "0:30",
    "playlist_url": "https://music.apple.com/kz/playlist/gym/pl.u-XkD0vBrC2raNrq2?l=ru"
  }
];

// Hardcore Quotes (Goggins & Laid)
const hardcoreQuotes = [
  {
    quote_ru: "Don't stop when you're tired. Stop when you're done! — Дэвид Гоггинс",
    quote_en: "Don't stop when you're tired. Stop when you're done! — David Goggins",
    sub_ru: "Мотивационный ключ: Преодоление болевого порога",
    sub_en: "Mindset Key: Pushing past the friction barrier"
  },
  {
    quote_ru: "They don't know me, son! Who's gonna carry the boats and the logs?! — Дэвид Гоггинс",
    quote_en: "They don't know me, son! Who's gonna carry the boats and the logs?! — David Goggins",
    sub_ru: "Мотивационный ключ: Несгибаемая стойкость духа",
    sub_en: "Mindset Key: Relentless resilience under extreme load"
  },
  {
    quote_ru: "You are in danger of living a comfortable life. Stay hard! — Дэвид Гоггинс",
    quote_en: "You are in danger of living a comfortable life. Stay hard! — David Goggins",
    sub_ru: "Мотивационный ключ: Выход из зоны комфорта",
    sub_en: "Mindset Key: Seeking friction over comfort"
  },
  {
    quote_ru: "Turn your perceived weaknesses into your greatest weapons. — Дэвид Лэйд",
    quote_en: "Turn your perceived weaknesses into your greatest weapons. — David Laid",
    sub_ru: "Мотивационный ключ: Трансформация от сколиоза до идеала",
    sub_en: "Mindset Key: Transforming insecurity into aesthetic perfection"
  },
  {
    quote_ru: "Heavy iron doesn't care about excuses. Squeeze and lock it out! — Дэвид Лэйд",
    quote_en: "Heavy iron doesn't care about excuses. Squeeze and lock it out! — David Laid",
    sub_ru: "Мотивационный ключ: Преданность тяжелому железу",
    sub_en: "Mindset Key: Heavy progressive overload"
  },
  {
    quote_ru: "The 40% rule: when your mind says you are finished, you are only at 40%. — Дэвид Гоггинс",
    quote_en: "The 40% rule: when your mind says you are finished, you are only at 40%. — David Goggins",
    sub_ru: "Мотивационный ключ: Скрытые резервы человеческого тела",
    sub_en: "Mindset Key: Unleashing hidden neurological capacity"
  }
];

// Motivation Videos Database (Goggins & Laid)
const motivationVideos = [
  {
    id: 'goggins_boats',
    speaker: 'David Goggins',
    speaker_tag: 'NAVY SEAL / MENTAL TOUGHNESS',
    title_ru: 'Гоггинс бежит и мотивирует тебя (1 час бега и дисциплины)',
    title_en: 'David Goggins Running Motivation (1 Hour Pure Discipline)',
    quote_ru: 'Останавливайся не тогда, когда устал, а когда сделал работу.',
    quote_en: "Don't stop when you're tired. Stop when you're done.",
    desc_ru: 'Культовое мотивационное видео Дэвида Гоггинса. Речь о дисциплине, уничтожении лени и готовности взять на себя тяжесть, когда все остальные сдаются.',
    desc_en: 'David Goggins iconic mental toughness video. Pushing through friction and taking responsibility when others break.',
    youtube_id: 'TkT-H2e-kmA',
    thumbnail: 'https://img.youtube.com/vi/TkT-H2e-kmA/hqdefault.jpg'
  },
  {
    id: 'laid_interview',
    speaker: 'David Laid',
    speaker_tag: 'GYMSHARK / AESTHETIC LEGEND',
    title_ru: 'Дэвид Лэйд — Трансформация и тренировки',
    title_en: 'David Laid — Transformation, Training & Aesthetics',
    quote_ru: 'Преврати худощавость и сколиоз в легендарную форму.',
    quote_en: 'Turn your insecurities into relentless aesthetic drive.',
    desc_ru: 'Большое видео с Дэвидом Лэйдом на русском языке: как он начинал тренироваться, преодолел сколиоз и построил тело мечты.',
    desc_en: 'David Laid in-depth story: from skinny kid with scoliosis to aesthetic icon inspiring millions worldwide.',
    youtube_id: 'qzma64Xn5N4',
    thumbnail: 'https://img.youtube.com/vi/qzma64Xn5N4/hqdefault.jpg'
  },
  {
    id: 'laid_transform',
    speaker: 'David Laid',
    speaker_tag: '3 YEAR TRANSFORMATION / 14-17',
    title_ru: 'David Laid — The 3 Year Natural Transformation',
    title_en: 'David Laid — 3 Year Natural Transformation (Age 14-17)',
    quote_ru: 'Каждая тренировка — это шаг к совершенству. Без оправданий.',
    quote_en: 'Every single session is a step closer to aesthetic excellence.',
    desc_ru: 'Легендарнейшее видео трансформации Дэвида Лэйда с 14 до 17 лет, ставшее мировым феноменом и эталоном эстетического бодибилдинга.',
    desc_en: 'The legendary transformation video that ignited the modern aesthetic fitness movement worldwide.',
    youtube_id: 'n-uWtKO6JDo',
    thumbnail: 'https://img.youtube.com/vi/n-uWtKO6JDo/hqdefault.jpg'
  },
  {
    id: 'goggins_calloused',
    speaker: 'David Goggins',
    speaker_tag: 'NAVY SEAL / THE 40% RULE',
    title_ru: 'Дэвид Гоггинс — Правило 40% и мозолистый разум',
    title_en: 'David Goggins — The 40% Rule & Calloused Mind',
    quote_ru: 'Мозолистый разум строится преодолением трудностей каждый день.',
    quote_en: 'A calloused mind is built through daily voluntary friction.',
    desc_ru: 'Гоггинс объясняет, как мозг пытается заставить нас сдаться задолго до реального отказа мышц, и как взломать эту систему.',
    desc_en: 'Goggins reveals how the mind negotiates surrender long before physical failure, and how to build mental callous.',
    youtube_id: 'TkT-H2e-kmA',
    thumbnail: 'https://img.youtube.com/vi/TkT-H2e-kmA/hqdefault.jpg'
  }
];

// Sports Nutrition & Gear Database
const sportsNutritionData = [
  {
    id: 'creatine',
    category: 'supplement',
    name_ru: 'Креатин Моногидрат',
    name_en: 'Creatine Monohydrate',
    tag_ru: 'СИЛА & МАССА #1',
    tag_en: 'STRENGTH & ATP #1',
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700&auto=format&fit=crop&q=80',
    dosage_ru: '3–5 г в день ежедневно',
    dosage_en: '3–5g daily consistently',
    what_ru: 'Натуральное природное вещество, находящееся в мышечных клетках. Служит прямым сырьем для ресинтеза АТФ — основного источника энергии для взрывных силовых сокращений.',
    what_en: 'A naturally occurring molecule stored in muscle tissue. Directly replenishes ATP reserves for explosive strength output and power production.',
    how_ru: 'Принимайте по 3-5 грамм каждый день (в тренировочные дни — после тренировки с углеводами или сывороточным протеином, в дни отдыха — утром с водой или соком). Фаза загрузки НЕ обязательна.',
    how_en: 'Take 3-5 grams every single day. Post-workout with carbs/protein on training days; in the morning on rest days. A loading phase is not necessary.',
    myths_ru: '• Миф: "Креатин портит почки" — опровергнуто более чем 500 клиническими исследованиями.\n• Миф: "Креатин нужно циклировать" — моногидрат можно принимать годами без привыкания.',
    myths_en: '• Myth: "Creatine damages kidneys" — thoroughly debunked by 500+ clinical trials in healthy adults.\n• Myth: "You must cycle it" — safe for continuous year-round usage.'
  },
  {
    id: 'whey_protein',
    category: 'supplement',
    name_ru: 'Сывороточный Протеин (Whey)',
    name_en: 'Whey Protein (Concentrate / Isolate)',
    tag_ru: 'МЫШЕЧНЫЙ РОСТ',
    tag_en: 'HYPERTROPHY & RECOVERY',
    image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=700&auto=format&fit=crop&q=80',
    dosage_ru: '1–2 порции (25–50 г белка/день)',
    dosage_en: '1–2 scoops (25–50g protein/day)',
    what_ru: 'Быстроусвояемый белок высокой биологической ценности из молочной сыворотки. Богат лейцином и всеми незаменимыми аминокислотами для запуска синтеза белка (mTOR).',
    what_en: 'Fast-digesting, high-biological-value protein rich in leucine and essential amino acids to spark muscle protein synthesis (mTOR).',
    how_ru: 'Размешайте 1 мерную ложку с 250-300 мл воды или молока. Оптимально: сразу после тренировки или в качестве белкового перекуса между приемами пищи.',
    how_en: 'Mix 1 scoop with 250-300ml water or milk. Ideal post-workout or between meals to hit your daily 1.6–2.2g/kg protein target.',
    myths_ru: '• Миф: "Протеин — это химия" — это обычный концентрированный белок из натурального молока.\n• Миф: "Белок усваивается только по 30 г за раз" — организм усваивает всё, меняется лишь скорость.',
    myths_en: '• Myth: "Protein powder is unnatural" — it is simply filtered dairy protein.\n• Myth: "Body only absorbs 30g at once" — entire amount is absorbed, only digestion speed varies.'
  },
  {
    id: 'preworkout',
    category: 'drink',
    name_ru: 'Предтренировочный Комплекс',
    name_en: 'Pre-Workout Booster (Caffeine & Pump)',
    tag_ru: 'ЭНЕРГИЯ & ПАМП',
    tag_en: 'ENERGY & NITRIC OXIDE',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=700&auto=format&fit=crop&q=80',
    dosage_ru: '1 скуп за 20–30 мин до тренировки',
    dosage_en: '1 scoop 20–30 mins prior to gym',
    what_ru: 'Специальная синергетическая смесь: Кофеин (фокус и бодрость ЦНС), Бета-аланин (буфер молочной кислоты, эффект покалывания кожи) и L-Цитруллин малат (расширение сосудов и дикий памп).',
    what_en: 'Potent synergistic blend of Caffeine (CNS alertness), Beta-Alanine (lactic acid buffering / tingling sensations), and L-Citrulline Malate (nitric oxide vasodilation & pump).',
    how_ru: 'Размешать с водой и выпить за 20-30 минут до зала. Начинайте с половины мерной ложки для оценки переносимости кофеина.',
    how_en: 'Consume 20-30 minutes before training. Start with half a scoop to assess individual caffeine tolerance.',
    myths_ru: '• Предостережение: Не принимайте ближе чем за 6 часов до сна, иначе пострадает восстановительный сон.\n• Делайте перерывы каждые 4-6 недель для перезагрузки рецепторов.',
    myths_en: '• Caution: Do not take within 6 hours of sleep to safeguard deep sleep recovery.\n• Cycle off every 4-6 weeks to reset adenosine receptors.'
  },
  {
    id: 'isotonics',
    category: 'drink',
    name_ru: 'Изотоники и Электролиты',
    name_en: 'Isotonic Sports Drinks & Electrolytes',
    tag_ru: 'ГИДРАТАЦИЯ & СУДОРОГИ',
    tag_en: 'HYDRATION & CRAMP DEFENSE',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=700&auto=format&fit=crop&q=80',
    dosage_ru: 'Пить мелкими глотками во время зала',
    dosage_en: 'Sip steadily during intense sessions',
    what_ru: 'Водные растворы с осмотическим давлением как у крови. Содержат ключевые электролиты (натрий, калий, магний) и 4-6% легкоусвояемых углеводов для поддержания уровня глюкозы.',
    what_en: 'Fluids formulated with osmotic pressure identical to human blood plasma, replenishing lost sodium, potassium, magnesium, and endurance glucose.',
    how_ru: 'Размешайте порошок в шейкере и пейте каждые 10-15 минут тренировки. Особенно критично в жару или при тяжелых тренировках свыше 60 минут.',
    how_en: 'Sip throughout prolonged workouts (>60 mins) or in hot gym environments to prevent neuromuscular fatigue and cramping.',
    myths_ru: '• Отличие от обычных энергетиков: изотоник НЕ содержит ударных доз сахара и кофеина — его цель гидратация, а не взвинчивание пульса.',
    myths_en: '• Difference vs energy drinks: Isotonics do NOT spike heart rate with heavy caffeine; their goal is purely cellular rehydration.'
  },
  {
    id: 'bcaa_eaa',
    category: 'supplement',
    name_ru: 'BCAA & EAA (Аминокислоты)',
    name_en: 'BCAA & EAA Amino Complex',
    tag_ru: 'АНТИКАТАБОЛИЗМ',
    tag_en: 'ANTI-CATABOLIC SUPPORT',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&auto=format&fit=crop&q=80',
    dosage_ru: '5–10 г во время тренировки',
    dosage_en: '5–10g intra-workout',
    what_ru: 'Комплекс незаменимых аминокислот с разветвленной цепью (Лейцин, Изолейцин, Валин). Защищает мышечные волокна от разрушения при дефиците калорий.',
    what_en: 'Branched-Chain and Essential Amino Acids acting as immediate muscle substrate to blunt protein breakdown during caloric deficit or fasted lifting.',
    how_ru: 'Принимайте во время тренировки с холодной водой, особенно на «сушке» или при утренних тренировках натощак.',
    how_en: 'Drink during fasted workouts or heavy cut phases to preserve hard-earned muscle tissue.',
    myths_ru: '• Если вы закрываете суточную норму белка из мяса, яиц и протеина, BCAA не являются строгой необходимостью, но дают отличный вкус воде и легкую подпитку.',
    myths_en: '• If daily dietary protein intake is optimal (>1.8g/kg), BCAAs are optional but deliver refreshing hydration and intra-set support.'
  },
  {
    id: 'gainer',
    category: 'supplement',
    name_ru: 'Гейнер (Массонабор)',
    name_en: 'Mass Gainer High-Calorie Shake',
    tag_ru: 'ДЛЯ ЭКТОМОРФОВ',
    tag_en: 'HARDGAINERS FUEL',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=700&auto=format&fit=crop&q=80',
    dosage_ru: '1 порция (500–800 ккал)',
    dosage_en: '1 shake (500–800 kcal)',
    what_ru: 'Высококалорийная смесь белков и сложных углеводов (овсяная мука, мальтодекстрин). Создана для людей с быстрым обменом веществ, которым трудно набирать вес.',
    what_en: 'High-density protein-carbohydrate formula engineered for ectomorphs who struggle to reach hypercaloric surplus through whole foods alone.',
    how_ru: 'Принимайте 1 порцию между обедом и ужином или сразу после тяжелой тренировки ног/спины.',
    how_en: 'Take between solid meals or right after punishing leg/back sessions to rapidly refuel glycogen and spike caloric surplus.',
    myths_ru: '• Людям, склонным к быстрому набору жира, гейнер НЕ рекомендуется — лучше отдавать предпочтение чистому сывороточному протеину.',
    myths_en: '• Not recommended for endomorphs or easy-fat-gainers — prioritize pure whey isolate instead.'
  },
  {
    id: 'lifting_belt',
    category: 'gear',
    name_ru: 'Атлетический Кожаный Пояс',
    name_en: 'Heavy Duty Leather Lifting Belt',
    tag_ru: 'БЕЗОПАСНОСТЬ ПОЗВОНОЧНИКА',
    tag_en: 'SPINAL STABILITY',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&auto=format&fit=crop&q=80',
    dosage_ru: 'Веса 80%+ от 1ПМ',
    dosage_en: 'Heavy sets >80% 1RM',
    what_ru: 'Жесткий силовой пояс толщиной 10–13 мм. Работает как внешняя опора для брюшного пресса при маневре Вальсальвы, создавая монолитное внутрибрюшное давление.',
    what_en: 'Rigid 10-13mm leather belt providing an unyielding surface for the abdominal wall to brace against during the Valsalva maneuver.',
    how_ru: 'Надевайте строго на рабочих околопредельных подходах в приседаниях, становой тяге и армейском жиме. Затягивайте плотно, но так, чтобы можно было глубоко вдохнуть животом.',
    how_en: 'Wear solely on top working sets in squats, deadlifts, and OHP. Cinch tight enough to brace against while allowing full belly breath.',
    myths_ru: '• Ошибка: Носить пояс на разминке и всю тренировку подряд — это атрофирует естественные стабилизаторы поясницы.',
    myths_en: '• Mistake: Wearing a belt during warm-ups and all workout long weakenes natural deep core stabilizers.'
  },
  {
    id: 'wrist_straps',
    category: 'gear',
    name_ru: 'Кистевые Бинты и Лямки (Straps)',
    name_en: 'Lifting Straps & Wrist Wraps',
    tag_ru: 'ТЯЖЕЛЫЙ ХВАТ & СУСТАВЫ',
    tag_en: 'GRIP ASSIST & WRIST LOCK',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=700&auto=format&fit=crop&q=80',
    dosage_ru: 'Тяги штанги, гантелей, подтягивания',
    dosage_en: 'Heavy pulls, rows & shrugs',
    what_ru: 'Лямки связывают кисть со штангой, выключая предплечья из слабого звена. Бинты стабилизируют лучезапястный сустав при жимах 100+ кг.',
    what_en: 'Lifting straps anchor your wrists directly to the bar, preventing grip failure from bottlenecking back hypertrophy. Wrist wraps immobilize the wrist joint.',
    how_ru: 'Используйте в финальных тяжелых подходах тяги в наклоне, румынской тяги или шрагах, чтобы спина получила 100% стимула до отказа предплечий.',
    how_en: 'Deploy on top sets of bent-over rows, RDLs, and shrugs so your target back musculature reaches failure before your forearms do.',
    myths_ru: '• Не бойтесь использовать лямки: предплечья тренируются отдельно, а спину нельзя недогружать из-за усталости пальцев.',
    myths_en: "• Don't avoid straps: forearm grip can be trained separately; never sacrifice prime back growth for grip fatigue."
  }
];

// Dictionary for Static Strings
const i18n = {
  ru: {
    topBarText: 'ДИСЦИПЛИНА И ЖЕЛЕЗО: База техники, мотивация Гоггинса и Лэйда, музыка для пампа и гид по спортпиту',
    navSubtitle: 'Iron & Pure Discipline',
    navExercises: 'Упражнения',
    navMotivation: 'Гоггинс & Лэйд',
    navMusic: 'Музыка для зала',
    navNutrition: 'Спортпит & Креатин',
    navPrograms: 'Программы',
    navTimer: 'Таймер',
    navAnatomy: 'Мышечные зоны',
    navMyPlan: 'Мой план',
    heroBadge: '⚡ HARDCORE TRAINING & PURE DISCIPLINE',
    heroTitle1: 'ЖЕЛЕЗО. ДИСЦИПЛИНА.',
    heroTitle2: 'БЕЗ ОПРАВДАНИЙ.',
    heroDesc: 'Никаких сладких энергетиков. Только тяжелая работа: база упражнений с разбором биомеханики, мотивация Дэвида Гоггинса и Дэвида Лэйда, встроенный плеер боевой музыки и научный гид по креатину и спортпиту.',
    heroCtaExplore: 'Открыть упражнения',
    heroCtaMotivation: 'Гоггинс & Лэйд',
    heroCtaMusic: 'Музыка для пампа',
    statForm: 'YouTube разборы',
    statMotivation: 'Гоггинс & Лэйд',
    statAudio: 'Плеер треков',
    statSupps: 'Гид по добавкам',
    cardViewDetails: 'Смотреть технику и видео',
    anatomyLabel: 'Выбор мышечной зоны',
    anatomyHint: 'Нажмите, чтобы отфильтровать',
    catAll: 'Все мышцы',
    catChest: 'Грудь',
    catBack: 'Спина',
    catLegs: 'Ноги и ягодицы',
    catShoulders: 'Плечи (Дельты)',
    catArms: 'Руки (Бицепс / Трицепс)',
    catCore: 'Пресс и Кор',
    catCardio: 'Кардио и HIIT',
    catStretch: 'Растяжка / Mobility',
    catalogTag: 'Библиотека движений',
    catalogTitle: 'Упражнения с видео-разбором',
    catalogSubtitle: 'Каждое упражнение содержит видеоинструкцию, биомеханику, ошибки и советы',
    eqAll: 'Любой инвентарь',
    eqBarbell: 'Штанга',
    eqDumbbell: 'Гантели',
    eqBodyweight: 'Свой вес',
    eqCable: 'Блоки / Кроссовер',
    eqMachine: 'Тренажеры',
    diffAll: 'Любая сложность',
    diffBeginner: 'Начинающий',
    diffInter: 'Средний',
    diffAdv: 'Продвинутый',
    searchPlaceholder: 'Поиск упражнения...',
    modalAboutTitle: 'О чем это упражнение и его роль',
    modalTechniqueTitle: 'Пошаговая техника выполнения',
    modalMistakesTitle: 'Частые ошибки и риски травм',
    modalTipTitle: 'Совет от тренера (Pro Tip)',
    modalSetsRepsTitle: 'Рекомендуемая схема:',
    addToRoutineBtn: 'Добавить в тренировку',
    programsTag: 'Сплиты и тренировочные дни',
    programsTitle: 'Готовые тренировочные программы',
    programsSubtitle: 'Сбалансированные схемы под разные цели: масса, рельеф, выносливость',
    timerTag: 'Контроль пауз',
    timerTitle: 'Таймер отдыха между подходами',
    timerDesc: 'Оптимальный отдых определяет гипертрофию и силу. Для тяжелых базовых приседаний и жимов выдерживайте 90–120 секунд, для изоляции — 45–60 секунд. Наш таймер подаст звуковой сигнал, когда пора начинать подход!',
    routineDrawerTitle: 'Моя тренировочная сессия',
    routineEstTime: 'Примерное время:',
    finishWorkoutBtn: 'Завершить тренировку',
    clearRoutineBtn: 'Очистить список',
    footerBio: 'Хардкорная фитнес-платформа для людей с несгибаемым характером. База биомеханики, мотивация Гоггинса и Лэйда, музыка для тренировок и гид по спортпиту.',
    footerNavTitle: 'Навигация',
    footerMusclesTitle: 'Категории',
    footerLangTitle: 'Язык / Language',
    targetMusclesLabel: 'Целевые мышцы:',
    addedToRoutine: 'Добавлено в план тренировки!',
    alreadyInRoutine: 'Уже есть в вашем плане',
    workoutCompletedToast: 'Тренировка успешно завершена! Отличная работа! 🔥',
    timerReady: 'Готов к старту',
    timerRunning: 'Идет отдых...',
    timerFinished: 'Время подхода! Вперед! ⚡',
    timerStart: 'Старт',
    timerPause: 'Пауза',
    viewProgramBtn: 'Посмотреть упражнения',
    motivationTag: 'ДИСЦИПЛИНА & ЭСТЕТИКА',
    motivationTitle: 'Дэвид Гоггинс и Дэвид Лэйд',
    motivationSubtitle: "Смотри видео, заряжайся несгибаемым духом 'Stay Hard' от Гоггинса и легендарной эстетикой и тяжелыми весами от Лэйда.",
    quoteBtn: 'Сгенерировать цитату Гоггинса/Лэйда',
    musicTag: 'GYM AUDIO & PUMP ENGINE',
    musicTitle: 'Музыка для тренировки',
    musicDesc: 'Включай музыку прямо на сайте, чтобы сразу войти в боевой режим. Синтез тяжелых басов, Phonk и Hardstyle битов держит ритм от первого до последнего подхода.',
    nowPlayingLabel: 'Сейчас играет:',
    nutritionTag: 'СПОРТПИТ, НАПИТКИ И ЭКИПИРОВКА',
    nutritionTitle: 'Креатин, Протеин и Спортивное Питание',
    nutritionSubtitle: 'Научный и честный гид: что работает на 100%, как принимать креатин и протеин, зачем нужны изотоники и когда надевать атлетический пояс.',
    toolTabTimer: 'Таймер отдыха',
    toolTabWarmup: 'Калькулятор разминки',
    warmupTag: 'Защита от травм & Сила',
    warmupTitle: 'Калькулятор разминки (Warm-up Sets)',
    warmupDesc: 'Разминка готовит ЦНС, суставы и связки к максимальному усилию без накопления усталости. Введи свой рабочий вес, и алгоритм распишет идеальную пирамиду подходов.',
    warmupWeightLabel: 'Рабочий вес в упражнении (кг):',
    warmupTypeLabel: 'Тип снаряда:',
    warmupRepsLabel: 'Рабочие повторения:',
    gearBarbell: 'Штанга (гриф 20 кг)',
    gearDumbbell: 'Гантели / Тренажер',
    calcWarmupBtn: 'Рассчитать пирамиду разминки',
    warmupPlanTitle: 'Твой протокол разминочных сетов',
    startLiveWorkoutBtn: '🔥 Начать тренировку (Live режим)'
  },
  en: {
    topBarText: 'IRON & DISCIPLINE: Movement biomechanics, Goggins & Laid motivation, pump audio & creatine guide',
    navSubtitle: 'Iron & Pure Discipline',
    navExercises: 'Exercises',
    navMotivation: 'Goggins & Laid',
    navMusic: 'Gym Audio',
    navNutrition: 'Nutrition & Creatine',
    navPrograms: 'Programs',
    navTimer: 'Rest Timer',
    navAnatomy: 'Muscle Zones',
    navMyPlan: 'My Routine',
    heroBadge: '⚡ HARDCORE TRAINING & PURE DISCIPLINE',
    heroTitle1: 'HEAVY IRON. DISCIPLINE.',
    heroTitle2: 'NO EXCUSES.',
    heroDesc: 'No sweet candy energy drinks. Pure relentless execution: comprehensive exercise biomechanics, David Goggins and David Laid motivation, built-in gym audio engine, and a science-backed creatine and sports nutrition guide.',
    heroCtaExplore: 'Explore Exercises',
    heroCtaMotivation: 'Goggins & Laid',
    heroCtaMusic: 'Gym Audio Engine',
    statForm: 'YouTube Breakdowns',
    statMotivation: 'Goggins & Laid',
    statAudio: 'Audio Player',
    statSupps: 'Creatine & Supps',
    cardViewDetails: 'View Form & Video',
    anatomyLabel: 'Target Muscle Group',
    anatomyHint: 'Click to filter exercises',
    catAll: 'All Muscles',
    catChest: 'Chest',
    catBack: 'Back',
    catLegs: 'Legs & Glutes',
    catShoulders: 'Shoulders (Delts)',
    catArms: 'Arms (Biceps/Triceps)',
    catCore: 'Abs & Core',
    catCardio: 'Cardio & HIIT',
    catStretch: 'Stretching & Mobility',
    catalogTag: 'Movement Library',
    catalogTitle: 'Exercises with Video Breakdown',
    catalogSubtitle: 'Every movement comes with video form instruction, biomechanics, mistakes, and cues',
    eqAll: 'All Equipment',
    eqBarbell: 'Barbell',
    eqDumbbell: 'Dumbbells',
    eqBodyweight: 'Bodyweight',
    eqCable: 'Cables / Machine',
    eqMachine: 'Machines',
    diffAll: 'All Levels',
    diffBeginner: 'Beginner',
    diffInter: 'Intermediate',
    diffAdv: 'Advanced',
    searchPlaceholder: 'Search exercises...',
    modalAboutTitle: 'What this movement is about & anatomy',
    modalTechniqueTitle: 'Step-by-step form execution',
    modalMistakesTitle: 'Common mistakes & injury hazards',
    modalTipTitle: 'Pro Coach Cue',
    modalSetsRepsTitle: 'Recommended Protocol:',
    addToRoutineBtn: 'Add to My Workout',
    programsTag: 'Splits & Routine Days',
    programsTitle: 'Pre-Built Workout Programs',
    programsSubtitle: 'Goal-oriented programs optimized for hypertrophy, fat loss, and strength',
    timerTag: 'Pacing Control',
    timerTitle: 'Inter-Set Rest Timer',
    timerDesc: 'Proper rest dictates hypertrophy and output. For heavy compound squats and presses, rest 90-120 seconds; for isolation movements, 45-60 seconds. Our timer will chime when it is time to lift!',
    routineDrawerTitle: 'Active Workout Session',
    routineEstTime: 'Estimated Duration:',
    finishWorkoutBtn: 'Complete Workout',
    clearRoutineBtn: 'Clear Routine',
    footerBio: 'Hardcore athletic platform engineered for disciplined lifters. Master biomechanics, draw fire from Goggins & Laid, pump with built-in audio, and optimize sports nutrition.',
    footerNavTitle: 'Navigation',
    footerMusclesTitle: 'Categories',
    footerLangTitle: 'Language / Язык',
    targetMusclesLabel: 'Target Muscles:',
    addedToRoutine: 'Added to your workout plan!',
    alreadyInRoutine: 'Already in your routine',
    workoutCompletedToast: 'Workout session complete! Outstanding effort! 🔥',
    timerReady: 'Ready to start',
    timerRunning: 'Resting...',
    timerFinished: 'Time for your set! Let’s go! ⚡',
    timerStart: 'Start',
    timerPause: 'Pause',
    viewProgramBtn: 'View Exercises',
    motivationTag: 'DISCIPLINE & AESTHETICS',
    motivationTitle: 'David Goggins & David Laid',
    motivationSubtitle: "Watch videos, tap into Goggins' unbreakable 'Stay Hard' mindset, and absorb David Laid's aesthetic perfection and heavy iron work.",
    quoteBtn: 'Generate Hardcore Quote',
    musicTag: 'GYM AUDIO & PUMP ENGINE',
    musicTitle: 'Workout Music Player',
    musicDesc: 'Fire up heavy workout tracks right in your browser. Phonk, Hardstyle bass, and aggressive synthwave loops keep the adrenaline coursing through your veins.',
    nowPlayingLabel: 'Now Playing:',
    nutritionTag: 'SPORTS NUTRITION, DRINKS & GEAR',
    nutritionTitle: 'Creatine, Whey Protein & Sports Nutrition',
    nutritionSubtitle: 'Science-backed, transparent guide: what works 100%, how to take creatine and whey, when you need isotonics, and when to buckle a lifting belt.',
    toolTabTimer: 'Rest Timer',
    toolTabWarmup: 'Warm-up Calculator',
    warmupTag: 'Injury Prevention & Strength',
    warmupTitle: 'Warm-up Sets Calculator',
    warmupDesc: 'Warming up primes CNS, joints and connective tissue for peak output without fatigue. Enter your target weight to calculate an optimal loading ramp.',
    warmupWeightLabel: 'Target working weight (kg):',
    warmupTypeLabel: 'Gear type:',
    warmupRepsLabel: 'Target reps:',
    gearBarbell: 'Barbell (20kg bar)',
    gearDumbbell: 'Dumbbells / Machine',
    calcWarmupBtn: 'Calculate Warm-up Pyramid',
    warmupPlanTitle: 'Your Warm-up Protocol',
    startLiveWorkoutBtn: '🔥 Start Live Workout'
  }
};

// Initialize App
function initApp() {
  loadRoutineFromStorage();
  initTimer();
  setLanguage(currentLang);
  loadExercises();
  loadPrograms();
  renderMotivationVideos();
  renderNutritionGrid();
  updateMusicUI();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Global keydown handler for ESC key to close all modals and drawers
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeExerciseModal();
    closeMotivationModal();
    closeNutritionModal();
    toggleRoutineDrawer(false);
  }
});

// Change Language (RU / EN)
function setLanguage(lang) {
  currentLang = lang;
  setStoredItem('fitpulse_lang', lang);

  const btnRu = document.getElementById('lang-ru');
  const btnEn = document.getElementById('lang-en');
  if (btnRu && btnEn) {
    if (lang === 'ru') {
      btnRu.className = 'px-2.5 py-1 rounded-lg bg-fit-red text-white font-extrabold transition-all shadow-sm';
      btnEn.className = 'px-2.5 py-1 rounded-lg text-fit-muted hover:text-white transition-all';
    } else {
      btnEn.className = 'px-2.5 py-1 rounded-lg bg-fit-red text-white font-extrabold transition-all shadow-sm';
      btnRu.className = 'px-2.5 py-1 rounded-lg text-fit-muted hover:text-white transition-all';
    }
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang] && i18n[lang][key]) {
      el.innerText = i18n[lang][key];
    }
  });

  const searchInput = document.getElementById('exercise-search');
  if (searchInput) {
    searchInput.placeholder = i18n[lang].searchPlaceholder;
  }

  renderExercises();
  renderPrograms();
  renderRoutine();
  renderMotivationVideos();
  renderNutritionGrid();
  updateMusicUI();

  if (activeModalExercise) {
    populateModal(activeModalExercise);
  }

  if (window.lucide) window.lucide.createIcons();
}

// Fetch Exercises from API
async function loadExercises() {
  try {
    const res = await fetch('/api/exercises');
    const data = await res.json();
    if (data.status === 'success') {
      allExercises = data.exercises;
      renderExercises();
    }
  } catch (err) {
    console.error('Failed to load exercises:', err);
  }
}

// Render Exercises Grid
function renderExercises() {
  const container = document.getElementById('exercise-grid');
  if (!container) return;

  let filtered = allExercises;

  if (currentCategory !== 'all') {
    filtered = filtered.filter(i => i.category === currentCategory);
  }
  if (selectedEquipment !== 'all') {
    filtered = filtered.filter(i => i.equipment === selectedEquipment);
  }
  if (selectedDifficulty !== 'all') {
    filtered = filtered.filter(i => i.difficulty === selectedDifficulty);
  }
  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(i => 
      (i.name_ru && i.name_ru.toLowerCase().includes(q)) ||
      (i.name_en && i.name_en.toLowerCase().includes(q)) ||
      (i.target_muscle_ru && i.target_muscle_ru.toLowerCase().includes(q)) ||
      (i.target_muscle_en && i.target_muscle_en.toLowerCase().includes(q)) ||
      (i.description_ru && i.description_ru.toLowerCase().includes(q)) ||
      (i.description_en && i.description_en.toLowerCase().includes(q))
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center text-fit-muted">
        <div class="w-16 h-16 rounded-full bg-fit-card border border-fit-border flex items-center justify-center text-fit-muted mx-auto mb-3">
          <i data-lucide="search-x" class="w-8 h-8"></i>
        </div>
        <p class="text-base font-bold text-white mb-1">${currentLang === 'ru' ? 'Упражнения не найдены' : 'No exercises found'}</p>
        <p class="text-xs text-fit-muted">${currentLang === 'ru' ? 'Попробуйте сбросить фильтры или изменить поисковый запрос' : 'Try resetting your filters or search terms'}</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  container.innerHTML = filtered.map(item => {
    const title = currentLang === 'ru' ? item.name_ru : item.name_en;
    const targets = currentLang === 'ru' ? item.target_muscle_ru : item.target_muscle_en;
    const desc = currentLang === 'ru' ? item.description_ru : item.description_en;
    const sets = currentLang === 'ru' ? item.sets_reps_ru : item.sets_reps_en;

    let diffBadge = item.difficulty;
    if (currentLang === 'ru') {
      if (item.difficulty === 'beginner') diffBadge = 'Начинающий';
      if (item.difficulty === 'intermediate') diffBadge = 'Средний';
      if (item.difficulty === 'advanced') diffBadge = 'Продвинутый';
    } else {
      if (item.difficulty === 'beginner') diffBadge = 'Beginner';
      if (item.difficulty === 'intermediate') diffBadge = 'Intermediate';
      if (item.difficulty === 'advanced') diffBadge = 'Advanced';
    }

    let equipBadge = item.equipment;
    if (currentLang === 'ru') {
      if (item.equipment === 'barbell') equipBadge = 'Штанга';
      if (item.equipment === 'dumbbell') equipBadge = 'Гантели';
      if (item.equipment === 'bodyweight') equipBadge = 'Свой вес';
      if (item.equipment === 'cable') equipBadge = 'Блоки';
    } else {
      if (item.equipment === 'barbell') equipBadge = 'Barbell';
      if (item.equipment === 'dumbbell') equipBadge = 'Dumbbells';
      if (item.equipment === 'bodyweight') equipBadge = 'Bodyweight';
      if (item.equipment === 'cable') equipBadge = 'Cables';
    }

    return `
      <div class="bg-fit-card border border-fit-border rounded-3xl overflow-hidden hover:border-fit-red/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-xl hover:shadow-black/70">
        
        <div class="relative h-48 overflow-hidden bg-black/60 cursor-pointer" onclick="openExerciseModal(${item.id})">
          <img 
            src="${item.thumbnail_url}" 
            alt="${title}" 
            loading="lazy"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-fit-card via-black/20 to-transparent"></div>

          <div class="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-fit-red text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md">
            <i data-lucide="youtube" class="w-3.5 h-3.5"></i>
            <span>VIDEO</span>
          </div>

          <div class="absolute top-3 right-3 px-2.5 py-1 rounded-xl bg-black/70 backdrop-blur-md text-fit-amber text-[10px] font-bold border border-fit-border">
            ${diffBadge}
          </div>

          <div class="absolute inset-0 m-auto w-12 h-12 rounded-full bg-fit-red text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform scale-90 group-hover:scale-100 shadow-xl">
            <i data-lucide="play" class="w-5 h-5 fill-white translate-x-0.5"></i>
          </div>

          <div class="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-300">
            <span class="px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md font-medium text-fit-red">
              ${equipBadge}
            </span>
            <span class="font-mono bg-black/80 px-2 py-0.5 rounded-md text-white">
              ${sets.split(',')[0]}
            </span>
          </div>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 onclick="openExerciseModal(${item.id})" class="font-display font-extrabold text-lg text-white group-hover:text-fit-red transition-colors leading-snug cursor-pointer mb-1.5">
              ${title}
            </h3>
            
            <p class="text-xs text-fit-red font-medium mb-2 flex items-center gap-1.5">
              <i data-lucide="target" class="w-3.5 h-3.5 shrink-0"></i>
              <span class="truncate">${targets}</span>
            </p>

            <p class="text-xs text-fit-muted leading-relaxed line-clamp-2 mb-4">
              ${desc}
            </p>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-3 border-t border-fit-border/60">
            <button 
              type="button"
              onclick="openExerciseModal(${item.id})" 
              class="py-2.5 px-3 rounded-xl bg-fit-dark hover:bg-fit-border border border-fit-border text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <i data-lucide="play-circle" class="w-3.5 h-3.5 text-fit-red"></i>
              <span>${currentLang === 'ru' ? 'Видео' : 'Video'}</span>
            </button>
            
            <button 
              type="button"
              onclick="addToRoutine(${item.id})" 
              class="py-2.5 px-3 rounded-xl bg-fit-red hover:bg-red-600 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-md shadow-fit-red/25 transition-all active:scale-95 cursor-pointer"
            >
              <i data-lucide="plus" class="w-3.5 h-3.5 stroke-[3]"></i>
              <span>${currentLang === 'ru' ? 'В план' : 'Add'}</span>
            </button>
          </div>
        </div>

      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

// Category Tabs
function filterCategory(cat, shouldScroll = false) {
  currentCategory = cat;
  document.querySelectorAll('.cat-pill').forEach(btn => {
    if (btn.getAttribute('data-cat') === cat) {
      btn.className = 'cat-pill active px-4 py-2.5 rounded-xl font-bold text-xs bg-fit-red text-white whitespace-nowrap transition-all shadow-md shadow-fit-red/25 cursor-pointer';
    } else {
      btn.className = 'cat-pill px-4 py-2.5 rounded-xl font-medium text-xs bg-fit-card hover:bg-fit-border border border-fit-border text-white whitespace-nowrap transition-all cursor-pointer';
    }
  });
  renderExercises();
  if (shouldScroll) {
    const el = document.getElementById('exercises');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}

function filterEquipment(eq) {
  selectedEquipment = eq;
  renderExercises();
}

function filterDifficulty(diff) {
  selectedDifficulty = diff;
  renderExercises();
}

function handleSearch(val) {
  searchQuery = val;
  renderExercises();
}

// Exercise Detail & Video Modal
async function openExerciseModal(id) {
  if (allExercises.length === 0) {
    await loadExercises();
  }
  const ex = allExercises.find(i => i.id === id) || allExercises[0];
  if (!ex) return;

  activeModalExercise = ex;
  populateModal(ex);
  
  const modal = document.getElementById('exercise-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function populateModal(ex) {
  const title = currentLang === 'ru' ? ex.name_ru : ex.name_en;
  const target = currentLang === 'ru' ? ex.target_muscle_ru : ex.target_muscle_en;
  const desc = currentLang === 'ru' ? ex.description_ru : ex.description_en;
  const tech = currentLang === 'ru' ? ex.technique_ru : ex.technique_en;
  const mistakes = currentLang === 'ru' ? ex.mistakes_ru : ex.mistakes_en;
  const tip = currentLang === 'ru' ? ex.coach_tip_ru : ex.coach_tip_en;
  const sets = currentLang === 'ru' ? ex.sets_reps_ru : ex.sets_reps_en;

  const titleEl = document.getElementById('modal-title');
  if (titleEl) titleEl.innerText = title;
  
  const targetEl = document.getElementById('modal-target');
  if (targetEl) targetEl.innerText = `${i18n[currentLang].targetMusclesLabel} ${target}`;
  
  const catEl = document.getElementById('modal-category');
  if (catEl) catEl.innerText = ex.category.toUpperCase();
  
  const diffEl = document.getElementById('modal-difficulty');
  if (diffEl) diffEl.innerText = ex.difficulty.toUpperCase();
  
  const eqEl = document.getElementById('modal-equipment');
  if (eqEl) eqEl.innerText = ex.equipment.toUpperCase();

  const descEl = document.getElementById('modal-description');
  if (descEl) descEl.innerText = desc;
  
  const techEl = document.getElementById('modal-technique');
  if (techEl) techEl.innerText = tech;
  
  const mistEl = document.getElementById('modal-mistakes');
  if (mistEl) mistEl.innerText = mistakes;
  
  const tipEl = document.getElementById('modal-coach-tip');
  if (tipEl) tipEl.innerText = tip;
  
  const setsEl = document.getElementById('modal-sets-reps');
  if (setsEl) setsEl.innerText = sets;

  const iframe = document.getElementById('modal-youtube-iframe');
  if (iframe) {
    iframe.src = `https://www.youtube.com/embed/${ex.youtube_id}?enablejsapi=1&rel=0`;
  }
  const ytBtn = document.getElementById('modal-youtube-btn');
  if (ytBtn) {
    ytBtn.href = `https://www.youtube.com/watch?v=${ex.youtube_id}`;
  }
}

function closeExerciseModal() {
  const iframe = document.getElementById('modal-youtube-iframe');
  if (iframe) iframe.src = '';
  activeModalExercise = null;
  
  const modal = document.getElementById('exercise-modal');
  if (modal) {
    modal.classList.remove('flex');
    modal.classList.add('hidden');
  }
}

function addCurrentToRoutine() {
  if (activeModalExercise) {
    addToRoutine(activeModalExercise.id);
  }
}

// Motivation Videos & Quotes (Goggins & Laid)
function renderMotivationVideos() {
  const container = document.getElementById('motivation-videos-grid');
  if (!container) return;

  container.innerHTML = motivationVideos.map(m => {
    const title = currentLang === 'ru' ? m.title_ru : m.title_en;
    const quote = currentLang === 'ru' ? m.quote_ru : m.quote_en;
    const desc = currentLang === 'ru' ? m.desc_ru : m.desc_en;

    return `
      <div class="bg-fit-card border border-fit-border rounded-3xl overflow-hidden flex flex-col justify-between hover:border-fit-red/60 transition-all hover:-translate-y-1 group">
        <div class="relative h-48 bg-black cursor-pointer" onclick="openMotivationModal('${m.id}')">
          <img src="${m.thumbnail}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-fit-card via-black/40 to-transparent"></div>
          
          <div class="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-fit-red text-white text-[10px] font-black uppercase">
            ${m.speaker}
          </div>

          <div class="absolute inset-0 m-auto w-12 h-12 rounded-full bg-fit-red text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
            <i data-lucide="play" class="w-5 h-5 fill-white translate-x-0.5"></i>
          </div>

          <div class="absolute bottom-2.5 left-3 right-3 text-[11px] font-mono text-fit-amber truncate">
            "${quote}"
          </div>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-fit-muted block mb-1">${m.speaker_tag}</span>
            <h3 class="font-display font-extrabold text-base text-white mb-2 leading-snug group-hover:text-fit-red transition-colors">${title}</h3>
            <p class="text-xs text-fit-muted leading-relaxed line-clamp-3 mb-4">${desc}</p>
          </div>

          <button type="button" onclick="openMotivationModal('${m.id}')" class="w-full py-2.5 rounded-xl bg-fit-dark hover:bg-fit-red hover:text-white border border-fit-border text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all">
            <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
            <span>${currentLang === 'ru' ? 'Смотреть видео' : 'Watch Video'}</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

function openMotivationModal(motId) {
  const item = motivationVideos.find(m => m.id === motId);
  if (!item) return;

  const speakerEl = document.getElementById('mot-modal-speaker');
  const titleEl = document.getElementById('mot-modal-title');
  const quoteEl = document.getElementById('mot-modal-quote');
  const descEl = document.getElementById('mot-modal-desc');
  const iframe = document.getElementById('mot-modal-iframe');

  if (speakerEl) speakerEl.innerText = item.speaker;
  if (titleEl) titleEl.innerText = currentLang === 'ru' ? item.title_ru : item.title_en;
  if (quoteEl) quoteEl.innerText = `"${currentLang === 'ru' ? item.quote_ru : item.quote_en}"`;
  if (descEl) descEl.innerText = currentLang === 'ru' ? item.desc_ru : item.desc_en;
  if (iframe) {
    iframe.src = `https://www.youtube.com/embed/${item.youtube_id}?enablejsapi=1&rel=0`;
  }
  const ytBtn = document.getElementById('mot-modal-yt-btn');
  if (ytBtn) {
    ytBtn.href = `https://www.youtube.com/watch?v=${item.youtube_id}`;
  }

  const modal = document.getElementById('motivation-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeMotivationModal() {
  const iframe = document.getElementById('mot-modal-iframe');
  if (iframe) iframe.src = '';
  const modal = document.getElementById('motivation-modal');
  if (modal) {
    modal.classList.remove('flex');
    modal.classList.add('hidden');
  }
}

function getRandomHardcoreQuote() {
  const random = hardcoreQuotes[Math.floor(Math.random() * hardcoreQuotes.length)];
  const quoteText = document.getElementById('active-quote-text');
  const quoteAuthor = document.getElementById('active-quote-author');
  if (quoteText) quoteText.innerText = `"${currentLang === 'ru' ? random.quote_ru : random.quote_en}"`;
  if (quoteAuthor) quoteAuthor.innerText = currentLang === 'ru' ? random.sub_ru : random.sub_en;
  showToast(currentLang === 'ru' ? 'Новая цитата Гоггинса/Лэйда заряжена!' : 'Goggins & Laid Mindset updated!');
}

// Sports Nutrition & Gear Logic
function renderNutritionGrid() {
  const container = document.getElementById('nutrition-grid');
  if (!container) return;

  let filtered = sportsNutritionData;
  if (currentNutritionCategory !== 'all') {
    filtered = filtered.filter(i => i.category === currentNutritionCategory);
  }

  container.innerHTML = filtered.map(item => {
    const title = currentLang === 'ru' ? item.name_ru : item.name_en;
    const tag = currentLang === 'ru' ? item.tag_ru : item.tag_en;
    const dosage = currentLang === 'ru' ? item.dosage_ru : item.dosage_en;
    const what = currentLang === 'ru' ? item.what_ru : item.what_en;

    return `
      <div class="bg-fit-card border border-fit-border rounded-3xl overflow-hidden flex flex-col justify-between hover:border-fit-amber/60 transition-all hover:-translate-y-1 group">
        <div class="relative h-44 bg-black overflow-hidden cursor-pointer" onclick="openNutritionModal('${item.id}')">
          <img src="${item.image}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-fit-card via-black/30 to-transparent"></div>
          
          <div class="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-fit-amber text-black text-[10px] font-black uppercase">
            ${tag}
          </div>

          <div class="absolute bottom-2.5 left-3 right-3 text-[11px] font-mono text-zinc-300 bg-black/80 px-2 py-0.5 rounded-lg truncate">
            ⏱ ${dosage}
          </div>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 onclick="openNutritionModal('${item.id}')" class="font-display font-extrabold text-base text-white mb-2 leading-snug group-hover:text-fit-amber transition-colors cursor-pointer">${title}</h3>
            <p class="text-xs text-fit-muted leading-relaxed line-clamp-3 mb-4">${what}</p>
          </div>

          <button type="button" onclick="openNutritionModal('${item.id}')" class="w-full py-2.5 rounded-xl bg-fit-dark hover:bg-fit-amber hover:text-black border border-fit-border text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all">
            <i data-lucide="info" class="w-3.5 h-3.5"></i>
            <span>${currentLang === 'ru' ? 'Как принимать & Мифы' : 'Guide & Myths'}</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

function filterNutritionCategory(cat, shouldScroll = false) {
  currentNutritionCategory = cat;
  document.querySelectorAll('.nutri-tab').forEach(btn => {
    if (btn.getAttribute('data-nutri') === cat) {
      btn.className = 'nutri-tab active px-4 py-2 rounded-xl text-xs font-bold bg-fit-red text-white transition-all shadow-md shadow-fit-red/25';
    } else {
      btn.className = 'nutri-tab px-4 py-2 rounded-xl text-xs font-medium text-fit-muted hover:text-white transition-all';
    }
  });
  renderNutritionGrid();
  if (shouldScroll) {
    const el = document.getElementById('nutrition');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}

function openNutritionModal(id) {
  const item = sportsNutritionData.find(i => i.id === id);
  if (!item) return;

  const titleEl = document.getElementById('nutri-modal-title');
  const catEl = document.getElementById('nutri-modal-cat');
  const imgEl = document.getElementById('nutri-modal-img');
  const whatEl = document.getElementById('nutri-modal-what');
  const howEl = document.getElementById('nutri-modal-how');
  const mythsEl = document.getElementById('nutri-modal-myths');

  if (titleEl) titleEl.innerText = currentLang === 'ru' ? item.name_ru : item.name_en;
  if (catEl) catEl.innerText = currentLang === 'ru' ? item.tag_ru : item.tag_en;
  if (imgEl) imgEl.src = item.image;
  if (whatEl) whatEl.innerText = currentLang === 'ru' ? item.what_ru : item.what_en;
  if (howEl) howEl.innerText = currentLang === 'ru' ? item.how_ru : item.how_en;
  if (mythsEl) mythsEl.innerText = currentLang === 'ru' ? item.myths_ru : item.myths_en;

  const modal = document.getElementById('nutrition-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeNutritionModal() {
  const modal = document.getElementById('nutrition-modal');
  if (modal) {
    modal.classList.remove('flex');
    modal.classList.add('hidden');
  }
}

// Native HTML5 Audio Gym Music Player (Replacing synthetic phonk with real Apple Music playlist)
let playerAudio = null;

function initAudioPlayer() {
  if (!playerAudio) {
    playerAudio = new Audio();
    playerAudio.volume = musicVolume;

    playerAudio.addEventListener('timeupdate', () => {
      updateTrackProgress();
    });

    playerAudio.addEventListener('ended', () => {
      nextMusicTrack();
    });

    playerAudio.addEventListener('play', () => {
      isMusicPlaying = true;
      updateMusicUI();
    });

    playerAudio.addEventListener('pause', () => {
      isMusicPlaying = false;
      updateMusicUI();
    });
  }
}

function renderPlaylistTracks() {
  const container = document.getElementById('playlist-tracks-list');
  if (!container) return;

  container.innerHTML = gymTracks.map((t, idx) => {
    const isActive = idx === currentTrackIndex;
    return `
      <div 
        onclick="selectMusicTrack(${idx})"
        class="playlist-item flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer ${isActive ? 'bg-fit-red/15 border-fit-red shadow-sm' : 'bg-fit-dark/60 hover:bg-fit-card border-fit-border/60'}"
        data-track-idx="${idx}"
      >
        <div class="flex items-center gap-3 min-w-0">
          <span class="w-6 text-center font-mono font-bold text-xs ${isActive ? 'text-fit-red' : 'text-fit-muted'}">${idx + 1}</span>
          <img src="${t.artwork}" alt="${t.title}" class="w-9 h-9 rounded-lg object-cover border border-fit-border shrink-0">
          <div class="min-w-0">
            <h4 class="font-bold text-xs truncate ${isActive ? 'text-white' : 'text-zinc-200'}">${t.title}</h4>
            <p class="text-[11px] text-fit-muted truncate">${t.artist}</p>
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <span class="text-[10px] font-mono text-fit-muted">${t.duration_str}</span>
          <button type="button" class="w-7 h-7 rounded-lg flex items-center justify-center ${isActive && isMusicPlaying ? 'bg-fit-red text-white' : 'bg-fit-card text-fit-muted hover:text-white'}">
            <i data-lucide="${isActive && isMusicPlaying ? 'pause' : 'play'}" class="w-3.5 h-3.5 fill-current"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

function playTrack(idx) {
  initAudioPlayer();
  currentTrackIndex = idx;
  const track = gymTracks[currentTrackIndex];
  if (!track) return;

  if (!playerAudio.src || !playerAudio.src.endsWith(track.src)) {
    playerAudio.src = track.src;
  }

  playerAudio.play().then(() => {
    isMusicPlaying = true;
    updateMusicUI();
    renderPlaylistTracks();
    showToast(`Сейчас играет: ${track.title} 🎵`);
  }).catch(err => {
    console.warn('Playback error:', err);
    updateMusicUI();
    renderPlaylistTracks();
  });
}

function toggleMusicPlayback() {
  initAudioPlayer();
  const track = gymTracks[currentTrackIndex];

  if (isMusicPlaying) {
    if (playerAudio) playerAudio.pause();
    isMusicPlaying = false;
    updateMusicUI();
    renderPlaylistTracks();
  } else {
    if (!playerAudio.src || playerAudio.src === '') {
      playTrack(currentTrackIndex);
    } else {
      playerAudio.play().then(() => {
        isMusicPlaying = true;
        updateMusicUI();
        renderPlaylistTracks();
      }).catch(() => {
        playTrack(currentTrackIndex);
      });
    }
  }
}

function nextMusicTrack() {
  currentTrackIndex = (currentTrackIndex + 1) % gymTracks.length;
  playTrack(currentTrackIndex);
}

function prevMusicTrack() {
  currentTrackIndex = (currentTrackIndex - 1 + gymTracks.length) % gymTracks.length;
  playTrack(currentTrackIndex);
}

function selectMusicTrack(idx) {
  if (idx === currentTrackIndex && isMusicPlaying) {
    toggleMusicPlayback();
  } else {
    playTrack(idx);
  }
}

function setMusicVolume(val) {
  musicVolume = parseFloat(val);
  if (playerAudio) playerAudio.volume = musicVolume;
}

function seekTrackFromClick(e) {
  if (!playerAudio || !playerAudio.duration) return;
  const rect = e.currentTarget.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const pct = Math.max(0, Math.min(1, clickX / rect.width));
  playerAudio.currentTime = pct * playerAudio.duration;
  updateTrackProgress();
}

function updateTrackProgress() {
  if (!playerAudio || isNaN(playerAudio.duration)) return;
  const cur = playerAudio.currentTime;
  const dur = playerAudio.duration;
  const pct = dur > 0 ? (cur / dur) * 100 : 0;

  const progBar = document.getElementById('music-progress-bar');
  const curTimeEl = document.getElementById('music-current-time');
  const durTimeEl = document.getElementById('music-duration-time');

  if (progBar) progBar.style.width = `${pct}%`;
  if (curTimeEl) curTimeEl.innerText = formatTime(cur);
  if (durTimeEl) durTimeEl.innerText = formatTime(dur);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function updateMusicUI() {
  const track = gymTracks[currentTrackIndex];
  if (!track) return;

  const titleEl = document.getElementById('current-track-title');
  const artistEl = document.getElementById('current-track-artist');
  const artEl = document.getElementById('current-track-art');
  const statusBadge = document.getElementById('player-status-badge');
  const mainPlayBtn = document.getElementById('main-play-btn');
  const artPlayIcon = document.getElementById('art-play-icon');

  const barName = document.getElementById('bar-track-name');
  const barTempo = document.getElementById('bar-track-tempo');
  const floatingBtn = document.getElementById('floating-play-btn');
  const navMusicBtn = document.getElementById('nav-music-btn');

  if (titleEl) titleEl.innerText = track.title;
  if (artistEl) artistEl.innerText = track.artist;
  if (artEl) artEl.src = track.artwork;

  if (barName) barName.innerText = track.title;
  if (barTempo) barTempo.innerText = track.artist;

  if (statusBadge) {
    statusBadge.innerText = isMusicPlaying ? (currentLang === 'ru' ? 'ИГРАЕТ' : 'PLAYING') : (currentLang === 'ru' ? 'ОСТАНОВЛЕНО' : 'STOPPED');
    statusBadge.className = isMusicPlaying ? 'px-3 py-0.5 rounded-full bg-fit-red/20 text-fit-red text-[10px] font-mono font-bold uppercase mb-2 animate-pulse' : 'px-3 py-0.5 rounded-full bg-fit-dark border border-fit-border text-[10px] font-mono text-fit-muted font-bold uppercase mb-2';
  }

  if (mainPlayBtn) {
    mainPlayBtn.innerHTML = `
      <i data-lucide="${isMusicPlaying ? 'pause' : 'play'}" class="w-6 h-6 fill-white ${isMusicPlaying ? '' : 'translate-x-0.5'}"></i>
    `;
  }

  if (artPlayIcon) {
    artPlayIcon.setAttribute('data-lucide', isMusicPlaying ? 'pause' : 'play');
  }

  if (floatingBtn) {
    floatingBtn.innerHTML = `
      <i data-lucide="${isMusicPlaying ? 'pause' : 'play'}" class="w-3.5 h-3.5 fill-white"></i>
      <span>${isMusicPlaying ? (currentLang === 'ru' ? 'Пауза' : 'Pause') : (currentLang === 'ru' ? 'Музыка' : 'Audio')}</span>
    `;
  }

  if (navMusicBtn) {
    if (isMusicPlaying) {
      navMusicBtn.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl bg-fit-red text-white text-xs font-black shadow-lg shadow-fit-red/30 animate-pulse transition-all cursor-pointer';
    } else {
      navMusicBtn.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl bg-fit-dark hover:bg-fit-border border border-fit-border text-fit-muted hover:text-white text-xs font-semibold transition-all cursor-pointer';
    }
  }

  if (window.lucide) window.lucide.createIcons();
}

// Workout Programs
async function loadPrograms() {
  try {
    const res = await fetch('/api/programs');
    const data = await res.json();
    if (data.status === 'success') {
      allPrograms = data.programs;
      renderPrograms();
    }
  } catch (err) {
    console.error('Failed to load programs:', err);
  }
}

function renderPrograms() {
  const container = document.getElementById('programs-grid');
  if (!container) return;

  container.innerHTML = allPrograms.map(p => {
    const title = currentLang === 'ru' ? p.title_ru : p.title_en;
    const desc = currentLang === 'ru' ? p.description_ru : p.description_en;
    const level = currentLang === 'ru' ? p.level_ru : p.level_en;
    const ids = p.exercise_ids.split(',').map(Number);

    return `
      <div class="bg-fit-card border border-fit-border rounded-3xl overflow-hidden flex flex-col justify-between hover:border-fit-red/50 transition-all hover:-translate-y-1">
        <div class="relative h-44 bg-black">
          <img src="${p.image_url}" alt="${title}" class="w-full h-full object-cover">
          <div class="absolute inset-0 bg-gradient-to-t from-fit-card via-black/30 to-transparent"></div>
          
          <div class="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-fit-red text-white text-[10px] font-black uppercase">
            ${level}
          </div>
          <div class="absolute bottom-3 right-3 px-2 py-0.5 rounded-lg bg-black/70 backdrop-blur-md text-[11px] font-mono text-white">
            ⏱ ${p.duration}
          </div>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="font-display font-extrabold text-base text-white mb-2 leading-snug">${title}</h3>
            <p class="text-xs text-fit-muted leading-relaxed line-clamp-3 mb-4">${desc}</p>
          </div>

          <button type="button" onclick="loadProgramToRoutine('${p.slug}', [${ids.join(',')}])" class="w-full py-2.5 rounded-xl bg-fit-dark hover:bg-fit-red hover:text-white border border-fit-border text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer">
            <i data-lucide="plus-circle" class="w-4 h-4"></i>
            <span>${currentLang === 'ru' ? 'Загрузить в мой план' : 'Load into Routine'}</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

function loadProgramToRoutine(slug, ids) {
  let countAdded = 0;
  ids.forEach(id => {
    const ex = allExercises.find(i => i.id === id);
    if (ex && !myRoutine.some(r => r.id === id)) {
      myRoutine.push({
        id: ex.id,
        name_ru: ex.name_ru,
        name_en: ex.name_en,
        sets_reps_ru: ex.sets_reps_ru,
        sets_reps_en: ex.sets_reps_en,
        completed_sets: [false, false, false, false]
      });
      countAdded++;
    }
  });

  saveRoutineToStorage();
  renderRoutine();
  toggleRoutineDrawer(true);
  showToast(currentLang === 'ru' ? `Программа загружена (+${countAdded} упражнений)` : `Program loaded (+${countAdded} exercises)`);
}

// My Routine Drawer State
let routineDrawerTimeout = null;
function toggleRoutineDrawer(show) {
  const drawer = document.getElementById('routine-drawer');
  if (!drawer) return;
  if (routineDrawerTimeout) clearTimeout(routineDrawerTimeout);

  if (show) {
    drawer.classList.remove('hidden');
    void drawer.offsetWidth;
    drawer.classList.remove('opacity-0');
    drawer.classList.add('opacity-100');
  } else {
    drawer.classList.remove('opacity-100');
    drawer.classList.add('opacity-0');
    routineDrawerTimeout = setTimeout(() => {
      drawer.classList.add('hidden');
    }, 300);
  }
}

function addToRoutine(id) {
  const ex = allExercises.find(i => i.id === id);
  if (!ex) return;

  if (myRoutine.some(i => i.id === id)) {
    showToast(i18n[currentLang].alreadyInRoutine);
    return;
  }

  myRoutine.push({
    id: ex.id,
    name_ru: ex.name_ru,
    name_en: ex.name_en,
    sets_reps_ru: ex.sets_reps_ru,
    sets_reps_en: ex.sets_reps_en,
    completed_sets: [false, false, false, false]
  });

  saveRoutineToStorage();
  renderRoutine();
  showToast(i18n[currentLang].addedToRoutine);
}

function renderRoutine() {
  const container = document.getElementById('routine-list');
  const countBadge = document.getElementById('routine-count-badge');
  const itemsCountText = document.getElementById('routine-items-count');
  const estTime = document.getElementById('routine-est-time');

  if (countBadge) countBadge.innerText = myRoutine.length;
  if (itemsCountText) itemsCountText.innerText = `${myRoutine.length} ${currentLang === 'ru' ? 'упражнений выбрано' : 'exercises selected'}`;
  if (estTime) estTime.innerText = `${myRoutine.length * 8} ${currentLang === 'ru' ? 'мин' : 'mins'}`;

  if (!container) return;

  if (myRoutine.length === 0) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center py-16 text-fit-muted">
        <div class="w-16 h-16 rounded-full bg-fit-card border border-fit-border flex items-center justify-center text-fit-border mb-3">
          <i data-lucide="dumbbell" class="w-8 h-8"></i>
        </div>
        <p class="font-bold text-white text-sm mb-1">${currentLang === 'ru' ? 'Ваш тренировочный план пуст' : 'Your workout plan is empty'}</p>
        <p class="text-xs text-fit-muted max-w-xs">${currentLang === 'ru' ? 'Добавьте упражнения из каталога или выберите готовую программу' : 'Add exercises from the catalog or choose a ready-made program'}</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  container.innerHTML = myRoutine.map((item, idx) => {
    const title = currentLang === 'ru' ? item.name_ru : item.name_en;
    const sets = currentLang === 'ru' ? item.sets_reps_ru : item.sets_reps_en;

    return `
      <div class="bg-fit-card border border-fit-border p-3.5 rounded-2xl flex flex-col gap-2">
        <div class="flex items-start justify-between">
          <div>
            <h4 class="font-bold text-xs text-white">${title}</h4>
            <span class="text-[11px] text-fit-red font-mono">${sets}</span>
          </div>
          <button type="button" onclick="removeFromRoutine(${item.id})" class="text-fit-muted hover:text-red-400 p-1 cursor-pointer">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>

        <div class="flex items-center gap-1.5 pt-1 border-t border-fit-border/40 text-[11px]">
          <span class="text-fit-muted text-[10px] mr-1">${currentLang === 'ru' ? 'Подходы:' : 'Sets:'}</span>
          ${[0, 1, 2, 3].map(setIdx => `
            <button 
              type="button"
              onclick="toggleSetCompleted(${item.id}, ${setIdx})" 
              class="w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center border transition-all cursor-pointer ${item.completed_sets[setIdx] ? 'bg-fit-red border-fit-red text-white' : 'bg-fit-dark border-fit-border text-fit-muted hover:border-fit-red'}"
            >
              ${setIdx + 1}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

function toggleSetCompleted(itemId, setIdx) {
  const item = myRoutine.find(i => i.id === itemId);
  if (!item) return;

  item.completed_sets[setIdx] = !item.completed_sets[setIdx];
  saveRoutineToStorage();
  renderRoutine();

  if (item.completed_sets[setIdx]) {
    startRestTimerAuto();
  }
}

function removeFromRoutine(id) {
  myRoutine = myRoutine.filter(i => i.id !== id);
  saveRoutineToStorage();
  renderRoutine();
}

function clearRoutine() {
  myRoutine = [];
  saveRoutineToStorage();
  renderRoutine();
}

function completeWorkoutSession() {
  if (myRoutine.length === 0) {
    showToast('Сначала добавьте упражнения в тренировку');
    return;
  }

  const breakdown = myRoutine.map(item => {
    const exName = currentLang === 'ru' ? item.name_ru : item.name_en;
    const sets = [];
    const setsCount = item.sets_count || 3;
    const defaultWeight = item.category === 'legs' ? 80 : item.category === 'chest' ? 70 : 50;
    for (let s = 1; s <= setsCount; s++) {
      sets.push({ num: s, weight: defaultWeight, reps: 10, completed: true });
    }
    return {
      name: exName,
      tonnage: defaultWeight * 10 * setsCount,
      sets: sets
    };
  });

  const totalTonnage = breakdown.reduce((acc, cur) => acc + cur.tonnage, 0);
  const totalSets = breakdown.reduce((acc, cur) => acc + cur.sets.length, 0);
  const estTime = myRoutine.length * 12;

  lastWorkoutSummary = {
    date: new Date().toLocaleDateString(currentLang === 'ru' ? 'ru-RU' : 'en-US'),
    durationMinutes: estTime,
    totalTonnage: totalTonnage,
    completedSets: totalSets,
    exercisesCount: myRoutine.length,
    breakdown: breakdown
  };

  toggleRoutineDrawer(false);

  // Play chime and confetti
  playWorkoutCompleteChime();
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 120,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#EF4444', '#DC2626', '#F59E0B', '#FFFFFF']
    });
  }

  // Populate Summary Modal
  const durEl = document.getElementById('summary-duration');
  const tonEl = document.getElementById('summary-tonnage');
  const setsEl = document.getElementById('summary-sets');
  const exCountEl = document.getElementById('summary-exercises-count');
  const breakdownEl = document.getElementById('summary-breakdown');

  if (durEl) durEl.innerText = `${estTime} мин`;
  if (tonEl) tonEl.innerText = `${totalTonnage.toLocaleString('ru-RU')} кг`;
  if (setsEl) setsEl.innerText = totalSets.toString();
  if (exCountEl) exCountEl.innerText = myRoutine.length.toString();

  if (breakdownEl) {
    breakdownEl.innerHTML = breakdown.map((item, idx) => `
      <div class="p-2.5 rounded-xl bg-fit-dark border border-fit-border/70">
        <div class="flex items-center justify-between font-bold text-xs text-white mb-1">
          <span>${idx + 1}. ${item.name}</span>
          <span class="text-fit-amber">${item.tonnage.toLocaleString('ru-RU')} кг</span>
        </div>
        <div class="text-[11px] text-fit-muted space-x-2">
          ${item.sets.map(s => `<span>#${s.num}: <b>${s.weight}кг×${s.reps}</b></span>`).join(' • ')}
        </div>
      </div>
    `).join('');
  }

  const sumModal = document.getElementById('workout-summary-modal');
  if (sumModal) {
    sumModal.classList.remove('hidden');
    sumModal.classList.add('flex');
  }

  clearRoutine();
}

function saveRoutineToStorage() {
  try {
    setStoredItem('fitpulse_routine', JSON.stringify(myRoutine));
  } catch (e) {}
}

function loadRoutineFromStorage() {
  try {
    const saved = getStoredItem('fitpulse_routine');
    if (saved) myRoutine = JSON.parse(saved);
  } catch (e) {}
}

// Rest Timer System
function initTimer() {
  updateTimerDisplay();
}

function updateTimerToggleButton() {
  const toggleBtn = document.getElementById('timer-toggle-btn');
  if (toggleBtn) {
    toggleBtn.innerHTML = `
      <i data-lucide="${isTimerRunning ? 'pause' : 'play'}" class="w-4 h-4 fill-white"></i>
      <span id="timer-btn-text">${isTimerRunning ? (i18n[currentLang]?.timerPause || 'Пауза') : (i18n[currentLang]?.timerStart || 'Старт')}</span>
    `;
    if (window.lucide) window.lucide.createIcons();
  }
}

function setTimerSeconds(sec) {
  timerTotalSeconds = sec;
  timerRemainingSeconds = sec;
  
  if (isTimerRunning) {
    clearInterval(timerInterval);
    isTimerRunning = false;
  }

  const statusEl = document.getElementById('timer-status');
  if (statusEl) {
    statusEl.innerText = i18n[currentLang].timerReady;
    statusEl.className = 'text-[11px] font-bold uppercase tracking-wider text-fit-muted mt-1';
  }
  updateTimerToggleButton();

  document.querySelectorAll('.preset-btn').forEach(btn => {
    const btnSec = btn.getAttribute('data-sec');
    if (btnSec ? btnSec == sec : btn.innerText.startsWith(sec.toString())) {
      btn.className = 'preset-btn active px-4 py-2 rounded-xl bg-fit-red text-white font-extrabold text-xs transition-all cursor-pointer shadow-md shadow-fit-red/25';
    } else {
      btn.className = 'preset-btn px-4 py-2 rounded-xl bg-fit-dark hover:bg-fit-border border border-fit-border text-xs font-bold text-white transition-all cursor-pointer';
    }
  });

  updateTimerDisplay();
}

function toggleTimer() {
  if (isTimerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  if (timerRemainingSeconds <= 0) {
    timerRemainingSeconds = timerTotalSeconds;
  }
  isTimerRunning = true;
  updateTimerToggleButton();
  const statusEl = document.getElementById('timer-status');
  if (statusEl) {
    statusEl.innerText = i18n[currentLang].timerRunning;
    statusEl.className = 'text-[11px] font-bold uppercase tracking-wider text-fit-red mt-1 animate-pulse';
  }

  if (timerInterval) clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    timerRemainingSeconds--;
    updateTimerDisplay();

    if (timerRemainingSeconds <= 0) {
      clearInterval(timerInterval);
      isTimerRunning = false;
      playBeep();
      updateTimerToggleButton();
      if (statusEl) {
        statusEl.innerText = i18n[currentLang].timerFinished;
        statusEl.className = 'text-[11px] font-bold uppercase tracking-wider text-fit-amber mt-1';
      }
      showToast(i18n[currentLang].timerFinished);
    }
  }, 1000);
}

function pauseTimer() {
  if (timerInterval) clearInterval(timerInterval);
  isTimerRunning = false;
  updateTimerToggleButton();
  const statusEl = document.getElementById('timer-status');
  if (statusEl) {
    statusEl.innerText = i18n[currentLang].timerReady;
    statusEl.className = 'text-[11px] font-bold uppercase tracking-wider text-fit-muted mt-1';
  }
}

function resetTimer() {
  pauseTimer();
  timerRemainingSeconds = timerTotalSeconds;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const mins = Math.floor(timerRemainingSeconds / 60);
  const secs = timerRemainingSeconds % 60;
  const str = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const displayEl = document.getElementById('timer-display');
  const quickEl = document.getElementById('quick-timer-display');
  if (displayEl) displayEl.innerText = str;
  if (quickEl) quickEl.innerText = str;

  const circle = document.getElementById('timer-progress-circle');
  if (circle && circle.style) {
    const fraction = timerRemainingSeconds / timerTotalSeconds;
    const offset = 264 - (264 * fraction);
    circle.style.strokeDashoffset = offset;
  }
}

function startRestTimerAuto() {
  resetTimer();
  startTimer();
}

function scrollToTimer() {
  const el = document.getElementById('timer-section');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// Web Audio API Sound Engine (Timer Beep, Boxing Bell, Victory Chime)
let soundAudioCtx = null;
let timerSoundEnabled = true;

function getSoundContext() {
  if (!soundAudioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) soundAudioCtx = new AudioCtx();
  }
  if (soundAudioCtx && soundAudioCtx.state === 'suspended') {
    soundAudioCtx.resume();
  }
  return soundAudioCtx;
}

function toggleTimerSound() {
  timerSoundEnabled = !timerSoundEnabled;
  const indText = document.getElementById('sound-indicator-text');
  const indBtn = document.getElementById('sound-indicator-btn');
  const liveSoundBtn = document.getElementById('live-sound-btn');
  
  if (indText) indText.innerText = timerSoundEnabled ? 'Звук: ВКЛ' : 'Звук: ВЫКЛ';
  if (indBtn) {
    indBtn.className = timerSoundEnabled 
      ? 'px-3 py-1.5 rounded-xl bg-fit-card border border-fit-border text-fit-red text-xs font-mono font-bold flex items-center gap-1.5 hover:bg-fit-border transition-all cursor-pointer'
      : 'px-3 py-1.5 rounded-xl bg-fit-card border border-fit-border text-fit-muted text-xs font-mono font-bold flex items-center gap-1.5 hover:bg-fit-border transition-all cursor-pointer';
  }
  if (liveSoundBtn) {
    liveSoundBtn.className = timerSoundEnabled
      ? 'p-2 rounded-xl bg-fit-card hover:bg-fit-border border border-fit-border text-fit-red text-xs font-bold cursor-pointer'
      : 'p-2 rounded-xl bg-fit-card hover:bg-fit-border border border-fit-border text-fit-muted text-xs font-bold cursor-pointer';
  }
  if (timerSoundEnabled) playTimerBeep();
  showToast(timerSoundEnabled ? 'Звук таймера включен 🔊' : 'Звук таймера выключен 🔇');
}

function playTimerBeep() {
  if (!timerSoundEnabled) return;
  try {
    const ctx = getSoundContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    
    // Boxing bell / high sports chime: two layered harmonic frequencies (C6 1046.5Hz + G6 1567.98Hz)
    [1046.5, 1567.98].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.25);
    });
  } catch (e) {
    console.warn('Audio beep error', e);
  }
}

function playBeep() {
  playTimerBeep();
}

function playWorkoutCompleteChime() {
  if (!timerSoundEnabled) return;
  try {
    const ctx = getSoundContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Major triad arpeggio: C5 (523), E5 (659), G5 (784), C6 (1046)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const noteTime = now + (idx * 0.12);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, noteTime);
      
      gain.gain.setValueAtTime(0.25, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.8);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(noteTime);
      osc.stop(noteTime + 0.85);
    });
  } catch (e) {}
}

// Tool Tabs Switcher (Rest Timer / Warm-up Calculator)
function switchToolsTab(tab) {
  const panelTimer = document.getElementById('panel-timer');
  const panelWarmup = document.getElementById('panel-warmup');
  const btnTimer = document.getElementById('tab-btn-timer');
  const btnWarmup = document.getElementById('tab-btn-warmup');

  if (tab === 'timer') {
    if (panelTimer) panelTimer.classList.remove('hidden');
    if (panelWarmup) panelWarmup.classList.add('hidden');
    if (btnTimer) {
      btnTimer.className = 'px-4 py-2 rounded-xl bg-fit-red text-white text-xs font-black flex items-center gap-2 transition-all shadow-md cursor-pointer';
    }
    if (btnWarmup) {
      btnWarmup.className = 'px-4 py-2 rounded-xl text-fit-muted hover:text-white text-xs font-bold flex items-center gap-2 transition-all cursor-pointer';
    }
  } else {
    if (panelTimer) panelTimer.classList.add('hidden');
    if (panelWarmup) panelWarmup.classList.remove('hidden');
    if (btnWarmup) {
      btnWarmup.className = 'px-4 py-2 rounded-xl bg-fit-red text-white text-xs font-black flex items-center gap-2 transition-all shadow-md cursor-pointer';
    }
    if (btnTimer) {
      btnTimer.className = 'px-4 py-2 rounded-xl text-fit-muted hover:text-white text-xs font-bold flex items-center gap-2 transition-all cursor-pointer';
    }
    calculateWarmUpSets();
  }
}

// Warm-up Sets Calculator (Pyramid Ramp)
function calculateWarmUpSets() {
  const weightInput = document.getElementById('warmup-target-weight');
  const gearInput = document.getElementById('warmup-gear-type');
  const repsInput = document.getElementById('warmup-work-reps');
  const resultsContainer = document.getElementById('warmup-results-list');
  const summaryBadge = document.getElementById('warmup-summary-badge');
  if (!weightInput || !resultsContainer) return;

  const targetWeight = Math.max(20, parseFloat(weightInput.value) || 100);
  const gear = gearInput ? gearInput.value : 'barbell';
  const workReps = parseInt(repsInput ? repsInput.value : 8) || 8;

  function roundTo2_5(val) {
    return Math.round(val / 2.5) * 2.5;
  }

  function getPlatesPerSide(total) {
    if (gear !== 'barbell' || total <= 20) return gear === 'barbell' ? 'Пустой гриф 20 кг' : 'Без блинов';
    const side = (total - 20) / 2;
    return `По ${side} кг на сторону`;
  }

  let set1Weight = gear === 'barbell' ? 20 : roundTo2_5(targetWeight * 0.35);
  let set2Weight = roundTo2_5(Math.max(set1Weight + 5, targetWeight * 0.5));
  let set3Weight = roundTo2_5(Math.max(set2Weight + 5, targetWeight * 0.7));
  let set4Weight = roundTo2_5(Math.max(set3Weight + 2.5, targetWeight * 0.85));

  const warmupSteps = [
    {
      num: '1',
      title: 'Разогрев и суставная мобильность',
      weight: set1Weight,
      reps: '12–15 повт.',
      desc: 'Пустой гриф, плавная амплитуда. Смазка суставов и разгон крови.',
      badge: gear === 'barbell' ? 'Гриф (20 кг)' : '35% веса',
      badgeColor: 'text-sky-400 bg-sky-950/40 border-sky-800'
    },
    {
      num: '2',
      title: 'Нейромышечная активация',
      weight: set2Weight,
      reps: '6–8 повт.',
      desc: 'Включение целевых двигательных единиц без закисления мышц.',
      badge: getPlatesPerSide(set2Weight),
      badgeColor: 'text-amber-400 bg-amber-950/40 border-amber-800'
    },
    {
      num: '3',
      title: 'Отработка идеальной траектории',
      weight: set3Weight,
      reps: '3–4 повт.',
      desc: 'Взрывная концентрическая фаза с идеальным контролем дыхания.',
      badge: getPlatesPerSide(set3Weight),
      badgeColor: 'text-amber-400 bg-amber-950/40 border-amber-800'
    },
    {
      num: '4',
      title: 'ЦНС-потенциация (Acclimatization)',
      weight: set4Weight,
      reps: '1–2 повт.',
      desc: 'Тело чувствует тяжелый вес перед рабочим подходом без расхода сил.',
      badge: getPlatesPerSide(set4Weight),
      badgeColor: 'text-rose-400 bg-rose-950/40 border-rose-800'
    }
  ];

  resultsContainer.innerHTML = `
    ${warmupSteps.map(s => `
      <div class="p-3.5 rounded-xl bg-fit-dark/80 border border-fit-border/80 flex items-center justify-between gap-3 hover:border-fit-border transition-all">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-fit-card border border-fit-border flex items-center justify-center font-mono font-black text-xs text-white shrink-0">
            ${s.num}
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h4 class="font-bold text-xs text-white">${s.title}</h4>
              <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${s.badgeColor}">${s.badge}</span>
            </div>
            <p class="text-[11px] text-fit-muted mt-0.5">${s.desc}</p>
          </div>
        </div>
        <div class="text-right shrink-0">
          <span class="font-mono font-black text-base text-white">${s.weight} кг</span>
          <span class="block text-[11px] font-mono text-fit-red font-bold">${s.reps}</span>
        </div>
      </div>
    `).join('')}

    <!-- TARGET WORK SET CARD -->
    <div class="p-4 rounded-xl bg-gradient-to-r from-fit-red/20 via-fit-card to-fit-red/10 border-2 border-fit-red flex items-center justify-between gap-3 shadow-lg shadow-fit-red/15">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-fit-red text-white flex items-center justify-center font-black shrink-0">
          🔥
        </div>
        <div>
          <h4 class="font-black text-sm text-white">РАБОЧИЕ ПОДХОДЫ (Top Sets)</h4>
          <p class="text-xs text-fit-muted">3–4 подхода на гипертрофию и прогрессивную перегрузку</p>
        </div>
      </div>
      <div class="text-right shrink-0">
        <span class="font-mono font-black text-xl text-fit-amber">${targetWeight} кг</span>
        <span class="block text-xs font-mono text-white font-extrabold">${workReps} повт. × 3-4 сета</span>
      </div>
    </div>
  `;

  if (summaryBadge) {
    summaryBadge.innerText = `Разминка перед ${targetWeight} кг`;
  }
}

// Live Workout Tracker Engine
let isLiveWorkoutActive = false;
let liveWorkoutStartTime = null;
let liveWorkoutInterval = null;
let liveSessionExercises = [];
let liveRestInterval = null;
let liveRestSeconds = 0;
let lastWorkoutSummary = null;

function startLiveWorkoutSession() {
  toggleRoutineDrawer(false);

  // If routine is empty, seed with top 3 exercises from exercisesDb
  if (!routineList || routineList.length === 0) {
    if (exercisesDb && exercisesDb.length > 0) {
      routineList = exercisesDb.slice(0, 3).map(e => ({
        id: e.id,
        name_ru: e.name_ru,
        name_en: e.name_en,
        category: e.category,
        sets_count: 3
      }));
      setStoredItem('fitpulse_routine', JSON.stringify(routineList));
      renderRoutineDrawer();
    }
  }

  // Build live session structure with sets
  liveSessionExercises = routineList.map((ex, exIdx) => {
    const defaultWeight = ex.category === 'legs' ? 80 : ex.category === 'chest' ? 70 : ex.category === 'back' ? 60 : 30;
    const defaultSetsCount = ex.sets_count || 3;
    const sets = [];
    for (let s = 1; s <= defaultSetsCount; s++) {
      sets.push({
        num: s,
        weight: defaultWeight,
        reps: 10,
        completed: false
      });
    }
    return {
      id: ex.id,
      name_ru: ex.name_ru,
      name_en: ex.name_en,
      category: ex.category,
      sets: sets
    };
  });

  isLiveWorkoutActive = true;
  liveWorkoutStartTime = Date.now();

  const modal = document.getElementById('live-workout-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  // Start live workout timer
  if (liveWorkoutInterval) clearInterval(liveWorkoutInterval);
  liveWorkoutInterval = setInterval(updateLiveWorkoutTimer, 1000);
  updateLiveWorkoutTimer();

  renderLiveWorkoutExercises();
  updateLiveWorkoutStats();

  showToast('Тренировка началась! Записывай подходы! 🔥');
}

function updateLiveWorkoutTimer() {
  if (!liveWorkoutStartTime) return;
  const elapsedSec = Math.floor((Date.now() - liveWorkoutStartTime) / 1000);
  const m = Math.floor(elapsedSec / 60);
  const s = elapsedSec % 60;
  const str = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  const timerEl = document.getElementById('live-workout-timer');
  if (timerEl) timerEl.innerText = str;
}

function renderLiveWorkoutExercises() {
  const container = document.getElementById('live-exercises-container');
  if (!container) return;

  container.innerHTML = liveSessionExercises.map((ex, exIdx) => {
    const exName = currentLang === 'ru' ? ex.name_ru : ex.name_en;
    const allCompleted = ex.sets.length > 0 && ex.sets.every(s => s.completed);

    return `
      <div class="bg-fit-dark border ${allCompleted ? 'border-emerald-500/60 shadow-lg shadow-emerald-500/10' : 'border-fit-border'} rounded-2xl p-4 sm:p-5 transition-all">
        <div class="flex items-center justify-between pb-3 border-b border-fit-border mb-4">
          <div class="flex items-center gap-3">
            <span class="w-7 h-7 rounded-lg bg-fit-red text-white flex items-center justify-center font-bold text-xs">
              ${exIdx + 1}
            </span>
            <div>
              <h4 class="font-black text-sm sm:text-base text-white">${exName}</h4>
              <span class="text-[11px] font-mono text-fit-muted uppercase">${ex.category}</span>
            </div>
          </div>
          ${allCompleted ? '<span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px] uppercase">Выполнено ✓</span>' : ''}
        </div>

        <!-- Sets Table -->
        <div class="space-y-2.5">
          <div class="grid grid-cols-12 gap-2 text-[10px] uppercase font-bold text-fit-muted px-2">
            <span class="col-span-2">Сет</span>
            <span class="col-span-4">Вес (кг)</span>
            <span class="col-span-3">Повторы</span>
            <span class="col-span-3 text-right">Статус</span>
          </div>

          ${ex.sets.map((set, setIdx) => `
            <div class="grid grid-cols-12 gap-2 items-center p-2 rounded-xl border ${set.completed ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-200' : 'bg-fit-card/70 border-fit-border text-white'} transition-all">
              <span class="col-span-2 font-mono font-bold text-xs text-fit-muted pl-1">#${set.num}</span>
              
              <div class="col-span-4 relative">
                <input 
                  type="number" 
                  step="2.5" 
                  min="0" 
                  max="500" 
                  value="${set.weight}" 
                  onchange="updateLiveSetWeight(${exIdx}, ${setIdx}, this.value)"
                  class="w-full bg-fit-dark border border-fit-border rounded-lg px-2 py-1.5 text-xs font-mono font-bold text-white outline-none focus:border-fit-red ${set.completed ? 'opacity-70' : ''}"
                />
              </div>

              <div class="col-span-3 relative">
                <input 
                  type="number" 
                  step="1" 
                  min="1" 
                  max="100" 
                  value="${set.reps}" 
                  onchange="updateLiveSetReps(${exIdx}, ${setIdx}, this.value)"
                  class="w-full bg-fit-dark border border-fit-border rounded-lg px-2 py-1.5 text-xs font-mono font-bold text-white outline-none focus:border-fit-red ${set.completed ? 'opacity-70' : ''}"
                />
              </div>

              <div class="col-span-3 text-right">
                <button 
                  type="button" 
                  onclick="toggleLiveSetComplete(${exIdx}, ${setIdx})"
                  class="w-full py-1.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 transition-all ${set.completed ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30' : 'bg-fit-dark hover:bg-fit-border border border-fit-border text-zinc-300'}"
                >
                  <i data-lucide="${set.completed ? 'check' : 'circle'}" class="w-3.5 h-3.5"></i>
                  <span>${set.completed ? 'Готово' : 'Сделать'}</span>
                </button>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="mt-3 pt-3 border-t border-fit-border/60 flex items-center justify-between">
          <button type="button" onclick="addLiveSet(${exIdx})" class="text-xs font-bold text-fit-red hover:underline flex items-center gap-1">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
            <span>Добавить подход</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

function updateLiveSetWeight(exIdx, setIdx, val) {
  if (liveSessionExercises[exIdx] && liveSessionExercises[exIdx].sets[setIdx]) {
    liveSessionExercises[exIdx].sets[setIdx].weight = parseFloat(val) || 0;
    updateLiveWorkoutStats();
  }
}

function updateLiveSetReps(exIdx, setIdx, val) {
  if (liveSessionExercises[exIdx] && liveSessionExercises[exIdx].sets[setIdx]) {
    liveSessionExercises[exIdx].sets[setIdx].reps = parseInt(val) || 0;
    updateLiveWorkoutStats();
  }
}

function addLiveSet(exIdx) {
  if (liveSessionExercises[exIdx]) {
    const sets = liveSessionExercises[exIdx].sets;
    const lastSet = sets[sets.length - 1];
    const newWeight = lastSet ? lastSet.weight : 50;
    const newReps = lastSet ? lastSet.reps : 10;
    sets.push({
      num: sets.length + 1,
      weight: newWeight,
      reps: newReps,
      completed: false
    });
    renderLiveWorkoutExercises();
    updateLiveWorkoutStats();
  }
}

function toggleLiveSetComplete(exIdx, setIdx) {
  if (!liveSessionExercises[exIdx] || !liveSessionExercises[exIdx].sets[setIdx]) return;
  const set = liveSessionExercises[exIdx].sets[setIdx];
  set.completed = !set.completed;

  if (set.completed) {
    showToast(`Подход #${set.num} выполнен: ${set.weight} кг × ${set.reps} повт.! 🔥`);
    startLiveRestTimer(90); // Start 90s inter-set rest
  }

  renderLiveWorkoutExercises();
  updateLiveWorkoutStats();
}

function startLiveRestTimer(seconds) {
  if (liveRestInterval) clearInterval(liveRestInterval);
  liveRestSeconds = seconds;

  const banner = document.getElementById('live-rest-banner');
  const countdownEl = document.getElementById('live-rest-countdown');
  if (banner) banner.classList.remove('hidden');

  function updateBannerDisplay() {
    const m = Math.floor(liveRestSeconds / 60);
    const s = liveRestSeconds % 60;
    if (countdownEl) countdownEl.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  updateBannerDisplay();

  liveRestInterval = setInterval(() => {
    liveRestSeconds--;
    updateBannerDisplay();

    if (liveRestSeconds <= 0) {
      clearInterval(liveRestInterval);
      if (banner) banner.classList.add('hidden');
      playTimerBeep();
      showToast('Отдых окончен! Время жать следующий подход! ⚡');
    }
  }, 1000);
}

function skipLiveRestTimer() {
  if (liveRestInterval) clearInterval(liveRestInterval);
  const banner = document.getElementById('live-rest-banner');
  if (banner) banner.classList.add('hidden');
  showToast('Отдых пропущен. Погнали!');
}

function updateLiveWorkoutStats() {
  let totalTonnage = 0;
  let completedSets = 0;

  liveSessionExercises.forEach(ex => {
    ex.sets.forEach(set => {
      if (set.completed) {
        totalTonnage += (set.weight * set.reps);
        completedSets++;
      }
    });
  });

  const tonnageHeader = document.getElementById('live-workout-tonnage');
  const completedHeader = document.getElementById('live-completed-sets-count');
  const bottomTonnage = document.getElementById('live-completed-tonnage');

  const formattedTonnage = totalTonnage.toLocaleString('ru-RU') + ' кг';

  if (tonnageHeader) tonnageHeader.innerText = formattedTonnage;
  if (bottomTonnage) bottomTonnage.innerText = formattedTonnage;
  if (completedHeader) completedHeader.innerText = completedSets.toString();
}

function cancelLiveWorkout() {
  if (confirm('Точно отменить текущую тренировку?')) {
    if (liveWorkoutInterval) clearInterval(liveWorkoutInterval);
    if (liveRestInterval) clearInterval(liveRestInterval);
    isLiveWorkoutActive = false;
    closeLiveWorkoutModal();
    showToast('Тренировка отменена');
  }
}

function closeLiveWorkoutModal() {
  const modal = document.getElementById('live-workout-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function finishLiveWorkoutSession() {
  if (liveWorkoutInterval) clearInterval(liveWorkoutInterval);
  if (liveRestInterval) clearInterval(liveRestInterval);
  isLiveWorkoutActive = false;

  const elapsedSeconds = Math.max(60, Math.floor((Date.now() - liveWorkoutStartTime) / 1000));
  const elapsedMinutes = Math.max(1, Math.round(elapsedSeconds / 60));

  let totalTonnage = 0;
  let completedSets = 0;
  const completedBreakdown = [];

  liveSessionExercises.forEach(ex => {
    const doneSets = ex.sets.filter(s => s.completed);
    if (doneSets.length > 0) {
      const exName = currentLang === 'ru' ? ex.name_ru : ex.name_en;
      let exTonnage = 0;
      doneSets.forEach(s => {
        exTonnage += (s.weight * s.reps);
        totalTonnage += (s.weight * s.reps);
        completedSets++;
      });
      completedBreakdown.push({
        name: exName,
        sets: doneSets,
        tonnage: exTonnage
      });
    }
  });

  lastWorkoutSummary = {
    date: new Date().toLocaleDateString(currentLang === 'ru' ? 'ru-RU' : 'en-US'),
    durationMinutes: elapsedMinutes,
    totalTonnage: totalTonnage,
    completedSets: completedSets,
    exercisesCount: completedBreakdown.length,
    breakdown: completedBreakdown
  };

  // Close live modal
  closeLiveWorkoutModal();

  // Save to DB via fetch /api/custom-workouts
  try {
    fetch('/api/custom-workouts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: `Live Сессия (${lastWorkoutSummary.date})`,
        exercises: completedBreakdown
      })
    }).catch(e => console.warn('Could not post workout to server', e));
  } catch (e) {}

  // Trigger celebration audio and confetti
  playWorkoutCompleteChime();
  if (window.confetti) {
    window.confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
  }

  // Populate Summary Modal
  const durEl = document.getElementById('summary-duration');
  const tonEl = document.getElementById('summary-tonnage');
  const setsEl = document.getElementById('summary-sets');
  const exCountEl = document.getElementById('summary-exercises-count');
  const breakdownEl = document.getElementById('summary-breakdown');

  if (durEl) durEl.innerText = `${elapsedMinutes} мин`;
  if (tonEl) tonEl.innerText = `${totalTonnage.toLocaleString('ru-RU')} кг`;
  if (setsEl) setsEl.innerText = completedSets.toString();
  if (exCountEl) exCountEl.innerText = completedBreakdown.length.toString();

  if (breakdownEl) {
    if (completedBreakdown.length === 0) {
      breakdownEl.innerHTML = '<p class="text-fit-muted italic">Вы не отметили ни одного подхода как выполненный.</p>';
    } else {
      breakdownEl.innerHTML = completedBreakdown.map((item, idx) => `
        <div class="p-2.5 rounded-xl bg-fit-dark border border-fit-border/70">
          <div class="flex items-center justify-between font-bold text-xs text-white mb-1">
            <span>${idx + 1}. ${item.name}</span>
            <span class="text-fit-amber">${item.tonnage.toLocaleString('ru-RU')} кг</span>
          </div>
          <div class="text-[11px] text-fit-muted space-x-2">
            ${item.sets.map(s => `<span>#${s.num}: <b>${s.weight}кг×${s.reps}</b></span>`).join(' • ')}
          </div>
        </div>
      `).join('');
    }
  }

  const sumModal = document.getElementById('workout-summary-modal');
  if (sumModal) {
    sumModal.classList.remove('hidden');
    sumModal.classList.add('flex');
  }
}

function closeWorkoutSummaryModal() {
  const modal = document.getElementById('workout-summary-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

// Export Workout Report to Clipboard (Telegram / Notes ready)
function exportWorkoutToClipboard() {
  if (!lastWorkoutSummary) {
    showToast('Нет данных тренировки для экспорта');
    return;
  }

  let text = `🔥 FITPULSE WORKOUT REPORT 🔥\n`;
  text += `📅 Дата: ${lastWorkoutSummary.date}\n`;
  text += `⏱ Длительность: ${lastWorkoutSummary.durationMinutes} мин\n`;
  text += `🏋️ Общий тоннаж: ${lastWorkoutSummary.totalTonnage.toLocaleString('ru-RU')} кг\n`;
  text += `🔢 Всего подходов: ${lastWorkoutSummary.completedSets}\n\n`;

  if (lastWorkoutSummary.breakdown && lastWorkoutSummary.breakdown.length > 0) {
    text += `Выполненные упражнения:\n`;
    lastWorkoutSummary.breakdown.forEach((item, idx) => {
      text += `\n${idx + 1}. ${item.name} (Тоннаж: ${item.tonnage.toLocaleString('ru-RU')} кг):\n`;
      item.sets.forEach(s => {
        text += `   • Сет #${s.num}: ${s.weight} кг × ${s.reps} повт.\n`;
      });
    });
  }

  text += `\nStay Hard! No Excuses. 💪\nПлатформа FitPulse`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Отчет скопирован в буфер! 📋 Вставляй в Telegram!');
    }).catch(() => {
      fallbackCopyText(text);
    });
  } else {
    fallbackCopyText(text);
  }
}

function fallbackCopyText(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('Отчет скопирован в буфер! 📋 Вставляй в Telegram!');
  } catch (e) {
    showToast('Не удалось скопировать текст');
  }
}

// Open Telegram Share with prefilled text
function openTelegramShare() {
  if (!lastWorkoutSummary) {
    showToast('Нет данных тренировки для отправки');
    return;
  }

  let text = `🔥 FITPULSE WORKOUT REPORT 🔥\n`;
  text += `📅 Дата: ${lastWorkoutSummary.date}\n`;
  text += `⏱ Длительность: ${lastWorkoutSummary.durationMinutes} мин\n`;
  text += `🏋️ Общий тоннаж: ${lastWorkoutSummary.totalTonnage.toLocaleString('ru-RU')} кг\n`;
  text += `🔢 Всего подходов: ${lastWorkoutSummary.completedSets}\n\n`;

  if (lastWorkoutSummary.breakdown && lastWorkoutSummary.breakdown.length > 0) {
    text += `Выполненные упражнения:\n`;
    lastWorkoutSummary.breakdown.forEach((item, idx) => {
      text += `\n${idx + 1}. ${item.name} (${item.tonnage.toLocaleString('ru-RU')} кг):\n`;
      item.sets.forEach(s => {
        text += `   • Сет #${s.num}: ${s.weight} кг × ${s.reps} повт.\n`;
      });
    });
  }

  text += `\nStay Hard! No Excuses. 💪\nПлатформа FitPulse`;

  const tgUrl = `https://t.me/share/url?text=${encodeURIComponent(text)}`;
  window.open(tgUrl, '_blank');
}

// Toast System
function showToast(message) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !msgEl) return;

  msgEl.innerText = message;
  toast.classList.remove('hidden', 'translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-20', 'opacity-0');
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 300);
  }, 3200);
}

// Mobile Menu
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

// Explicitly bind all functions to window
window.setLanguage = setLanguage;
window.filterCategory = filterCategory;
window.filterEquipment = filterEquipment;
window.filterDifficulty = filterDifficulty;
window.handleSearch = handleSearch;
window.openExerciseModal = openExerciseModal;
window.closeExerciseModal = closeExerciseModal;
window.addCurrentToRoutine = addCurrentToRoutine;
window.loadProgramToRoutine = loadProgramToRoutine;
window.toggleRoutineDrawer = toggleRoutineDrawer;
window.addToRoutine = addToRoutine;
window.removeFromRoutine = removeFromRoutine;
window.clearRoutine = clearRoutine;
window.toggleSetCompleted = toggleSetCompleted;
window.completeWorkoutSession = completeWorkoutSession;
window.setTimerSeconds = setTimerSeconds;
window.toggleTimer = toggleTimer;
window.resetTimer = resetTimer;
window.scrollToTimer = scrollToTimer;
window.toggleMobileMenu = toggleMobileMenu;

window.openMotivationModal = openMotivationModal;
window.closeMotivationModal = closeMotivationModal;
window.getRandomHardcoreQuote = getRandomHardcoreQuote;

window.toggleMusicPlayback = toggleMusicPlayback;
window.selectMusicTrack = selectMusicTrack;
window.nextMusicTrack = nextMusicTrack;
window.prevMusicTrack = prevMusicTrack;
window.setMusicVolume = setMusicVolume;
window.seekTrackFromClick = seekTrackFromClick;
window.playTrack = playTrack;
window.renderPlaylistTracks = renderPlaylistTracks;

window.filterNutritionCategory = filterNutritionCategory;
window.openNutritionModal = openNutritionModal;
window.closeNutritionModal = closeNutritionModal;

// New Live Workout, Warmup Calculator & Audio Sound bindings
window.toggleTimerSound = toggleTimerSound;
window.playTimerBeep = playTimerBeep;
window.playWorkoutCompleteChime = playWorkoutCompleteChime;
window.switchToolsTab = switchToolsTab;
window.calculateWarmUpSets = calculateWarmUpSets;
window.startLiveWorkoutSession = startLiveWorkoutSession;
window.renderLiveWorkoutExercises = renderLiveWorkoutExercises;
window.toggleLiveSetComplete = toggleLiveSetComplete;
window.updateLiveSetWeight = updateLiveSetWeight;
window.updateLiveSetReps = updateLiveSetReps;
window.addLiveSet = addLiveSet;
window.startLiveRestTimer = startLiveRestTimer;
window.skipLiveRestTimer = skipLiveRestTimer;
window.finishLiveWorkoutSession = finishLiveWorkoutSession;
window.cancelLiveWorkout = cancelLiveWorkout;
window.closeLiveWorkoutModal = closeLiveWorkoutModal;
window.exportWorkoutToClipboard = exportWorkoutToClipboard;
window.openTelegramShare = openTelegramShare;
window.closeWorkoutSummaryModal = closeWorkoutSummaryModal;
