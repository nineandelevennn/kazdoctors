/* Speaking Club — домашнее задание: нейрореабилитация. Устройство как в ent.js */
(window.CLUB = window.CLUB || []).push({
  id: "neuro", icon: "🧠", en: "Neurorehabilitation doctor",
  name: ["Нейрореабилитолог", "Нейрореабилитолог"],
  doctor: "Dr. Omarov", dv: "am_adam",

  vocab: [
    ["stroke", "инсульт", "инсульт"],
    ["weakness", "слабость (в руке, ноге)", "әлсіздік (қолда, аяқта)"],
    ["numbness", "онемение", "ұю, сезбей қалу"],
    ["balance", "равновесие", "тепе-теңдік"],
    ["slurred speech", "невнятная речь", "анық емес сөйлеу"],
    ["stiffness", "скованность, спастичность", "сіресу, құрысу"],
    ["fatigue", "сильная усталость", "қатты шаршау"],
    ["walking stick", "трость", "таяқ"],
    ["physiotherapy", "лечебная физкультура, физиотерапия", "емдік дене шынықтыру, физиотерапия"],
    ["recovery", "восстановление", "қалпына келу"],
    ["daily activities", "повседневные дела", "күнделікті істер"],
    ["fall", "падение", "құлау"]
  ],

  gaps: [
    { s: "After the stroke, I have ___ in my right arm. I can't lift a cup.", o: ["weakness", "balance", "recovery", "speech"] },
    { s: "My left hand feels ___, like pins and needles.", o: ["numb", "slurred", "tired", "broken"] },
    { s: "I lose my ___ when I turn around quickly. I almost fell.", o: ["balance", "speech", "weakness", "breath"] },
    { s: "My husband says my speech is ___. People don't understand me.", o: ["slurred", "numb", "stiff", "blocked"] },
    { s: "I feel very tired all the time. This ___ is common after a stroke.", o: ["fatigue", "fracture", "discharge", "balance"] },
    { s: "Our goal is to help you do your ___ activities, like washing and dressing, on your own.", o: ["daily", "rare", "sport", "dangerous"] }
  ],

  phrases: [
    { sit: ["Начало: представьтесь и объясните, чем вы будете помогать.", "Басы: өзіңізді таныстырып, немен көмектесетініңізді түсіндіріңіз."],
      o: ["Hello, I'm Dr. Omarov, a rehabilitation doctor. I'll help you with your recovery. How are you feeling today?", "Stand up and walk.", "What is your stroke?", "Tell me your NIHSS score."],
      why: ["Пациент после инсульта часто не знает, кто такой реабилитолог. Объясните свою роль одной фразой.", "Инсульттан кейінгі науқас реабилитологтың кім екенін жиі білмейді. Рөліңізді бір сөйлеммен түсіндіріңіз."] },
    { sit: ["Спросите, может ли пациент сам одеваться и мыться.", "Науқас өзі киініп, жуына ала ма — сұраңыз."],
      o: ["Can you get dressed and wash by yourself, or do you need some help?", "Are you independent in ADL?", "You can't dress, right?", "Who dresses you?"],
      why: ["Простой вопрос с вариантом «или вам помогают?» звучит без упрёка.", "«Әлде көмек керек пе?» деген нұсқасы бар қарапайым сұрақ кінәлаусыз естіледі."] },
    { sit: ["Спросите, были ли падения после выписки.", "Ауруханадан шыққаннан кейін құлаған-құламағанын сұраңыз."],
      o: ["Have you had any falls since you came home from the hospital?", "Did you fall?", "How many times you fall?", "Why do you fall?"],
      why: ["Have you had any…since…? — вопрос о периоде до сегодняшнего дня, поэтому Present Perfect.", "Have you had any…since…? — бүгінге дейінгі кезең туралы сұрақ, сондықтан Present Perfect."] },
    { sit: ["Рука скованная. Скажите, что подозреваете спастичность, и объясните, что это.", "Қол сіресіп тұр. Спастикаға күдіктенетініңізді айтып, оның не екенін түсіндіріңіз."],
      o: ["Your arm feels stiff when I move it. I think this is spasticity — the muscles are tight after the stroke. We can treat it.", "You have spastic hemiparesis, grade 2.", "Your arm will be like this forever.", "Just relax your arm. It's all in your head."],
      why: ["Что вы заметили → что подозреваете → что это значит → что можно сделать.", "Не байқадыңыз → неге күдіктенесіз → бұл нені білдіреді → не істеуге болады."] },
    { sit: ["Объясните план: ЛФК три раза в неделю.", "Жоспарды түсіндіріңіз: аптасына үш рет емдік дене шынықтыру."],
      o: ["We'll start with physiotherapy three times a week. The exercises will help you get stronger and walk more safely.", "Do exercises.", "Physio is optional, it's up to you.", "You'll be completely fine in two weeks."],
      why: ["Что будет + зачем. Не обещайте того, в чём не уверены.", "Не болады + не үшін. Сенімді болмаған нәрсеге уәде бермеңіз."] },
    { sit: ["Пациент спрашивает о прогнозе. Ответьте честно и с надеждой.", "Науқас болжам туралы сұрап тұр. Шынын айтып, үміт беріңіз."],
      o: ["Most recovery happens in the first few months, so this is an important time. It's hard to say exactly how much will come back, but regular exercise helps a lot.", "You'll be 100% normal.", "Nothing will change.", "Only God knows."],
      why: ["Честно: точно сказать нельзя. С надеждой: многое зависит от занятий.", "Шынын: нақты айту мүмкін емес. Үмітпен: көп нәрсе жаттығуға байланысты."] }
  ],

  before: [
    { who: "Patient", line: "Yes, twice. Once in the bathroom and once on the stairs.", o: ["Have you had any falls recently?", "Do you live alone?", "How are you today?", "Do you take any medicines?"] },
    { who: "Patient", line: "It's hard to say. Maybe five meters, then I need to sit down.", o: ["How far can you walk without a rest?", "How are you?", "Where do you live?", "Do you sleep well?"] },
    { who: "Doctor", line: "I understand how frustrating this is. Recovery takes time, but you are making progress.", o: ["I'm so tired of this. I can't even hold a spoon.", "Thank you, doctor.", "I walked to the shop yesterday!", "My daughter helps me."] },
    { who: "Doctor", line: "Great. Now try to stand up without using your hands.", o: ["Okay, I'm ready. I'm sitting on the edge of the bed.", "I feel dizzy.", "I want to go home.", "My leg hurts a lot."] }
  ],

  order: [
    "Hello, I'm Dr. Omarov, your rehabilitation doctor. How are you feeling today?",
    "Tired, and my right leg is still very weak.",
    "I'm sorry to hear that. Can you walk on your own at home?",
    "Let me check the strength in your arms and legs.",
    "Your leg is weaker than your arm, and your balance isn't very good yet.",
    "So, our plan is physiotherapy three times a week and some exercises at home."
  ],

  listen: [
    { f: "neuro-l1", v: "am_michael", text: "Since my stroke, my right hand is very weak. I can't hold a cup or write my name.",
      o: ["Weakness in the right hand", "Pain in the right shoulder", "Numbness in both feet", "Problems with speech"] },
    { f: "neuro-l2", v: "af_sarah", text: "My father keeps losing his balance. Last week he fell in the bathroom.",
      o: ["Her father has balance problems and falls", "Her father is confused", "Her father can't swallow", "Her father has headaches"] },
    { f: "neuro-l3", v: "bf_alice", text: "I'm tired all the time. Even after a short walk, I need to lie down for an hour.",
      o: ["Severe tiredness (fatigue)", "Pain when walking", "Shortness of breath", "Trouble sleeping"] },
    { f: "neuro-l4", v: "bm_george", text: "My arm feels tight and stiff, especially in the morning, and my fingers curl up.",
      o: ["Stiffness (spasticity) in the arm", "A broken arm", "Weakness in the leg", "Swollen fingers"] }
  ],

  reply: [
    { f: "neuro-r1", v: "bm_lewis", text: "Will I ever walk normally again?",
      o: ["I can't promise exactly, but many people improve a lot, especially in the first months. Let's work on it together.", "Yes, of course. In three months you'll walk like before.", "Honestly, probably not. Most people don't recover after a stroke.", "That depends on the size and the location of the infarct."] },
    { f: "neuro-r2", v: "am_eric", text: "The exercises are boring. I stopped doing them.",
      o: ["I understand, they can be boring. But they're really important for your recovery. Let's find exercises you enjoy more.", "That's okay. You can stop them if you don't like them.", "If you don't do the exercises, you'll never get better.", "Then let's just give you more medicine instead."] },
    { f: "neuro-r3", v: "am_michael", text: "My wife has to help me with everything. I feel useless.",
      o: ["That sounds really hard. Many people feel this way after a stroke. Our goal is to help you do more things on your own.", "Don't say that. You should be grateful that your wife helps you.", "Don't worry, you'll be completely independent next month.", "That's post-stroke depression. Let's go to the next question."] },
    { f: "neuro-r4", v: "bm_george", text: "Can I drive my car again?",
      o: ["Not yet. First we need to check your vision, strength and reaction time. When it's safe, we'll talk about it again.", "Yes, you can drive. Just be careful and drive slowly.", "No, people who've had a stroke can never drive again.", "I don't know. That's not my area."] }
  ],

  speak: [
    { f: "neuro-s1", sit: ["Первая консультация после инсульта. Представьтесь, объясните свою роль и спросите, что сейчас даётся тяжелее всего.", "Инсульттан кейінгі алғашқы кеңес. Өзіңізді таныстырып, рөліңізді түсіндіріп, қазір не ең қиын екенін сұраңыз."],
      model: "Hello, I'm Dr. Omarov. I'm a rehabilitation doctor, and I'll help you with your recovery after the stroke. First, I'd like to understand how you're doing. What is the most difficult thing for you right now?" },
    { f: "neuro-s2", sit: ["Рука скованная, пальцы сжимаются. Скажите, что подозреваете спастичность, и объясните простыми словами.", "Қол сіресіп, саусақтар жұмылып тұр. Спастикаға күдіктенетініңізді айтып, қарапайым сөзбен түсіндіріңіз."],
      model: "When I move your arm, the muscles feel very tight. I think this is spasticity. After a stroke, the brain can't control the muscles well, so they become stiff. The good news is that we have exercises and treatments that can help." },
    { f: "neuro-s3", sit: ["Объясните план реабилитации и реалистичный прогноз.", "Оңалту жоспарын және шынайы болжамды түсіндіріңіз."],
      model: "Here's our plan. You'll have physiotherapy three times a week, and you'll do some simple exercises at home every day. Most recovery happens in the first six months, so this is an important time. I can't say exactly how much will come back, but regular exercise makes a big difference." }
  ]
});
