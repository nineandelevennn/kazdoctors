/* Speaking Club — домашнее задание: ЛОР.
   Реплики с полем f озвучиваются: node club/tools/collect-lines.js, затем club/tools/make-audio.py */
(window.CLUB = window.CLUB || []).push({
  id: "ent", icon: "👂", en: "ENT doctor",
  name: ["ЛОР", "ЛОР"],
  doctor: "Dr. Nurlanova", dv: "af_heart",

  // 1. Слова: английский — русский — казахский
  vocab: [
    ["sore throat", "боль в горле", "тамақ ауыруы"],
    ["hoarse voice", "осипший голос", "қарлыққан дауыс"],
    ["blocked nose", "заложенный нос", "бітелген мұрын"],
    ["runny nose", "насморк, текут выделения из носа", "мұрыннан су ағуы"],
    ["nosebleed", "носовое кровотечение", "мұрыннан қан кету"],
    ["earache", "боль в ухе", "құлақ ауыруы"],
    ["ringing in the ears", "звон в ушах", "құлақтың шыңылдауы"],
    ["hearing loss", "снижение слуха", "естудің төмендеуі"],
    ["ear discharge", "выделения из уха", "құлақтан бөлінді ағуы"],
    ["difficulty swallowing", "трудно глотать", "жұтынудың қиындауы"],
    ["tonsils", "миндалины", "бадамша бездер"],
    ["sinuses", "пазухи носа", "мұрынның қосалқы қуыстары"]
  ],

  // 2. Слово в предложении (первый вариант — правильный, на экране варианты перемешиваются)
  gaps: [
    { s: "My left ear hurts, and there is some yellow ___ coming out of it.", o: ["discharge", "nosebleed", "tonsils", "hoarse"] },
    { s: "I can't breathe through my nose. It's ___ all the time.", o: ["blocked", "ringing", "loud", "hoarse"] },
    { s: "It really hurts when I ___ food.", o: ["swallow", "hear", "breathe", "blow"] },
    { s: "Your ___ are red and swollen, and I can see white spots on them.", o: ["tonsils", "sinuses", "lungs", "kidneys"] },
    { s: "My voice has been ___ for three weeks. I'm a teacher.", o: ["hoarse", "blocked", "deaf", "dizzy"] },
    { s: "I hear a ___ sound in my ears, especially at night.", o: ["ringing", "running", "bleeding", "swallowing"] }
  ],

  // 3. Нужная фраза
  phrases: [
    { sit: ["Начало приёма: поздоровайтесь и представьтесь.", "Қабылдаудың басы: амандасып, өзіңізді таныстырыңыз."],
      o: ["Hello, I'm Dr. Nurlanova, an ENT doctor. What brings you in today?", "Next! What do you want?", "Open your mouth, please.", "Hello. Tell me your diagnosis."],
      why: ["Сначала представьтесь, потом задайте открытый вопрос.", "Алдымен өзіңізді таныстырып, сосын ашық сұрақ қойыңыз."] },
    { sit: ["Уточните, какое ухо болит.", "Қай құлақ ауыратынын нақтылаңыз."],
      o: ["Which ear is it — the left or the right?", "Is your ear sick?", "Where is your ear?", "Do you have ears pain?"],
      why: ["Короткий вопрос с выбором: «левое или правое?» Пациенту легко ответить.", "Таңдауы бар қысқа сұрақ: «сол ма, оң ба?» Науқасқа жауап беру оңай."] },
    { sit: ["Спросите, как давно у пациента осипший голос.", "Науқастың дауысы қашаннан бері қарлыққанын сұраңыз."],
      o: ["How long have you had a hoarse voice?", "How long you have hoarse voice?", "When will your voice be hoarse?", "Since how much time hoarse?"],
      why: ["How long have you had…? — главный вопрос о длительности. Present Perfect, потому что голос осипший до сих пор.", "How long have you had…? — ұзақтық туралы басты сұрақ. Present Perfect, себебі дауыс әлі қарлығып тұр."] },
    { sit: ["Скажите, что подозреваете синусит, и объясните, что это.", "Синуситке күдіктенетініңізді айтып, оның не екенін түсіндіріңіз."],
      o: ["I think this could be sinusitis — an infection in the spaces behind your nose and cheeks.", "You have sinusitis. Next.", "This is acute rhinosinusitis with maxillary involvement.", "Maybe it's nothing, maybe it's cancer."],
      why: ["I think / could be — так говорят о подозрении. После названия болезни — объяснение простыми словами.", "I think / could be — күдік осылай айтылады. Аурудың атауынан кейін қарапайым сөзбен түсіндіру."] },
    { sit: ["Объясните, что сейчас посмотрите ухо отоскопом.", "Қазір құлақты отоскоппен қарайтыныңызды түсіндіріңіз."],
      o: ["I'd like to look inside your ear with a small light. It won't hurt.", "I will inspect your tympanic membrane via otoscopy.", "Don't move or it will hurt.", "Give me your ear."],
      why: ["I'd like to… — вежливо. «Маленький фонарик» понятнее, чем otoscopy, и пациент знает, что больно не будет.", "I'd like to… — сыпайы. «Кішкентай шам» otoscopy-ден түсініктірек, науқас ауырмайтынын біледі."] },
    { sit: ["Объясните диагноз: тонзиллит.", "Диагнозды түсіндіріңіз: тонзиллит."],
      o: ["You have tonsillitis. It's an infection of the tonsils, and it usually gets better in about a week.", "Your tonsils are bad.", "It's acute bacterial tonsillopharyngitis.", "It's tonsillitis, it's nothing, go home."],
      why: ["Название + что это + чего ждать. Так пациент понимает диагноз и не пугается.", "Атауы + бұл не + нені күту керек. Науқас диагнозды түсінеді, қорықпайды."] }
  ],

  // 4. Что было до этого? who: кто говорит эту реплику; первый вариант — правильный
  before: [
    { who: "Patient", line: "About five days ago. It started after a cold.", o: ["When did the earache start?", "Which ear hurts?", "Do you take any medicines?", "Have you had surgery before?"] },
    { who: "Patient", line: "No, I don't smoke, but my husband does.", o: ["Do you smoke?", "How long have you had it?", "Does it hurt?", "Where do you work?"] },
    { who: "Doctor", line: "Don't worry, this is common, and it's treatable.", o: ["Is it something serious, doctor?", "Thank you, doctor.", "My throat hurts.", "Can I go now?"] },
    { who: "Doctor", line: "So, to sum up: you've had a blocked nose and pain in your cheeks for two weeks. Is that right?", o: ["…and the pain is worse when I bend down.", "Hello, doctor.", "Yes, that's right.", "Goodbye, doctor."] }
  ],

  // 5. Порядок приёма (в правильном порядке)
  order: [
    "Hello, I'm Dr. Nurlanova. What brings you in today?",
    "My throat really hurts, and I have a fever.",
    "I'm sorry to hear that. How long have you had it?",
    "Let me have a look at your throat. Please open your mouth and say 'Ah'.",
    "I think this is tonsillitis — an infection of the tonsils.",
    "Do you have any questions?"
  ],

  // 6. Что беспокоит пациента? (аудио)
  listen: [
    { f: "ent-l1", v: "bf_emma", text: "I've had a terrible earache in my left ear since Monday, and there's some yellow liquid coming out of it.",
      o: ["Ear pain with discharge", "Hearing loss in both ears", "A sore throat", "Nosebleeds"] },
    { f: "ent-l2", v: "am_michael", text: "My nose has been blocked for about three weeks, and I have pain here, in my cheeks, especially when I bend down.",
      o: ["A blocked nose and pain in the cheeks", "A runny nose for three days", "Toothache", "Pain behind the eyes when reading"] },
    { f: "ent-l3", v: "af_sarah", text: "I'm a teacher, and my voice has been hoarse for a month. It's worse at the end of the day.",
      o: ["A hoarse voice for a month", "No voice for one day", "A sore throat with fever", "Pain when swallowing"] },
    { f: "ent-l4", v: "bm_george", text: "I keep hearing a ringing sound in my right ear, and I think I can't hear as well on that side.",
      o: ["Ringing and hearing loss in the right ear", "Pain in both ears", "Dizziness when standing up", "Discharge from the left ear"] }
  ],

  // 7. Что ответить? (аудио)
  reply: [
    { f: "ent-r1", v: "am_eric", text: "Doctor, is it cancer? My uncle had throat cancer.",
      o: ["I understand you're worried. Right now I don't see signs of cancer, but let's do some tests to be sure.", "Don't worry, I'm sure it's not cancer. Your throat looks completely normal.", "Cancer is possible. Your uncle had it, so your risk is very high.", "Let's not talk about cancer now. First tell me about your symptoms."] },
    { f: "ent-r2", v: "af_nicole", text: "It hurts so much when I swallow. I can't even drink water.",
      o: ["That sounds very painful. Have you had a fever as well?", "You should try to drink more water. It will help your throat.", "Is the odynophagia bilateral or unilateral?", "Okay. Open your mouth, please. Do you smoke?"] },
    { f: "ent-r3", v: "bm_lewis", text: "Do I really need surgery for my nose?",
      o: ["Not necessarily. First, we'll try a nasal spray. We'll think about surgery only if it doesn't help.", "Yes, surgery is the only way to fix this problem.", "I can't say. You'll have to ask the surgeon about that.", "Surgery is very safe, so there's nothing to worry about."] },
    { f: "ent-r4", v: "af_jessica", text: "I've been using nose drops every day for a year. I can't stop.",
      o: ["Thank you for telling me. Using drops for so long can make the nose even more blocked. Let's make a plan to stop them slowly.", "That's fine. Nose drops are safe, so you can continue using them.", "That was a big mistake. You should have stopped them a long time ago.", "You have rhinitis medicamentosa. Stop the decongestant today."] }
  ],

  // 8. Ваша очередь говорить
  speak: [
    { f: "ent-s1", sit: ["Пациент-иностранец пришёл с болью в горле. Поздоровайтесь, представьтесь, спросите, что беспокоит и как давно.", "Шетелдік науқас тамағы ауырып келді. Амандасып, өзіңізді таныстырып, не мазалайтынын және қашаннан бері екенін сұраңыз."],
      model: "Hello, I'm Dr. Nurlanova, an ENT doctor. Please have a seat. What brings you in today? I see. And how long has your throat been sore?" },
    { f: "ent-s2", sit: ["После осмотра вы подозреваете синусит. Скажите об этом простыми словами и объясните, какое обследование нужно.", "Тексеруден кейін синуситке күдіктенесіз. Мұны қарапайым сөзбен айтып, қандай тексеру керек екенін түсіндіріңіз."],
      model: "From what you've told me and what I can see, I think you may have sinusitis. That's an infection in the small spaces behind your nose and cheeks. To be sure, I'd like to do a scan of your sinuses." },
    { f: "ent-s3", sit: ["Объясните пациенту, что у него средний отит, что обычно бывает дальше и когда прийти снова.", "Науқасқа ортаңғы отит екенін, әрі қарай не болатынын және қашан қайта келу керегін түсіндіріңіз."],
      model: "You have an ear infection. It's called otitis media — an infection behind the eardrum. It's very common. I'll give you some medicine for the pain, and in most cases it gets better in a few days. If you still have pain or a fever after three days, please come back." }
  ]
});
