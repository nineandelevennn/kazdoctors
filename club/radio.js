/* Speaking Club — домашнее задание: рентгенология. Устройство как в ent.js */
(window.CLUB = window.CLUB || []).push({
  id: "radio", icon: "🩻", en: "Radiologist",
  name: ["Рентгенолог", "Рентгенолог"],
  doctor: "Dr. Bekova", dv: "af_heart",

  vocab: [
    ["scan", "снимок, исследование (КТ, МРТ)", "түсірілім, зерттеу (КТ, МРТ)"],
    ["contrast dye", "контрастное вещество", "контраст заты"],
    ["injection", "укол", "ине (инъекция)"],
    ["fracture", "перелом", "сынық"],
    ["spot", "очаг, пятно на снимке", "суреттегі ошақ, дақ"],
    ["shadow", "затемнение", "қараю (көлеңке)"],
    ["hold your breath", "задержите дыхание", "тынысыңызды ұстаңыз"],
    ["lie still", "лежите неподвижно", "қозғалмай жатыңыз"],
    ["claustrophobic", "боится замкнутого пространства", "тар жерден қорқады"],
    ["metal implant", "металлический имплант", "металл имплант"],
    ["allergic reaction", "аллергическая реакция", "аллергиялық реакция"],
    ["report", "заключение", "қорытынды"]
  ],

  gaps: [
    { s: "Please take off your jewelry. Metal can affect the ___.", o: ["scan", "fracture", "spot", "breath"] },
    { s: "Breathe in and ___ your breath… Now breathe normally.", o: ["hold", "lie", "swallow", "give"] },
    { s: "Are you ___ to anything, for example iodine or contrast dye?", o: ["allergic", "pregnant", "claustrophobic", "still"] },
    { s: "The X-ray shows a small ___ in your wrist. The bone is broken.", o: ["fracture", "cyst", "shadow", "contrast"] },
    { s: "The MRI machine is like a tunnel. Some people feel ___ inside.", o: ["claustrophobic", "allergic", "benign", "hoarse"] },
    { s: "Please lie ___ for about twenty minutes. If you move, the pictures will be blurry.", o: ["still", "fast", "loud", "hard"] }
  ],

  phrases: [
    { sit: ["Начало: представьтесь и проверьте, что перед вами нужный пациент.", "Басы: өзіңізді таныстырып, алдыңызда дұрыс науқас екенін тексеріңіз."],
      o: ["Hello, I'm Dr. Bekova, the radiologist. Can you tell me your full name and date of birth, please?", "Name?", "Are you the patient from room 5?", "Lie down on the table."],
      why: ["Представьтесь и попросите пациента самому назвать имя и дату рождения — так проверяют личность.", "Өзіңізді таныстырып, науқастың өз атын және туған күнін айтуын сұраңыз — тұлғаны осылай тексереді."] },
    { sit: ["Перед рентгеном спросите, нет ли беременности.", "Рентген алдында жүктілік жоқ па екенін сұраңыз."],
      o: ["Is there any chance you could be pregnant? X-rays can be harmful for a baby.", "Are you pregnant or not?", "You are not pregnant, right?", "Do you have babies?"],
      why: ["Is there any chance…? — мягкий вопрос. Объяснение «почему» снимает неловкость.", "Is there any chance…? — жұмсақ сұрақ. «Неге» деген түсініктеме ыңғайсыздықты азайтады."] },
    { sit: ["Объясните, что сейчас введёте контраст и что пациент может почувствовать.", "Қазір контраст енгізетініңізді және науқас не сезуі мүмкін екенін түсіндіріңіз."],
      o: ["I'm going to give you an injection of contrast dye. You may feel warm for a few seconds — that's normal.", "Contrast now.", "I will inject iodinated contrast medium intravenously.", "This injection is very dangerous."],
      why: ["Скажите, что будете делать и что пациент почувствует. Тогда тепло от контраста его не испугает.", "Не істейтініңізді және науқас не сезетінін айтыңыз. Сонда контрасттан болатын жылу оны қорқытпайды."] },
    { sit: ["На снимке лёгкого — небольшой очаг. Скажите об этом, не пугая.", "Өкпе суретінде кішкене ошақ бар. Қорқытпай айтыңыз."],
      o: ["I can see a small spot on your lung. It's too early to say what it is, so we'll do a CT scan to look more closely.", "You have lung cancer.", "There is a 2-centimeter opacity in the right upper lobe.", "It's probably nothing. Don't worry about it."],
      why: ["Честно: что видно и что пока неизвестно. И сразу следующий шаг — КТ.", "Шынын айтыңыз: не көрінеді, әлі не белгісіз. Сосын келесі қадам — КТ."] },
    { sit: ["Пациент просит результат прямо сейчас. Объясните, как он его получит.", "Науқас нәтижені қазір сұрап тұр. Оны қалай алатынын түсіндіріңіз."],
      o: ["I need to look at the images carefully first. I'll send the report to your doctor, and they'll discuss it with you.", "Read about it on the internet.", "It's a secret.", "I'm busy right now."],
      why: ["Объясните, почему не сразу, и кто и когда расскажет результат.", "Неге бірден емес екенін, нәтижені кім және қашан айтатынын түсіндіріңіз."] },
    { sit: ["Объясните находку: перелом лучевой кости без смещения.", "Табылғанды түсіндіріңіз: кәрі жіліктің ығыспаған сынығы."],
      o: ["The X-ray shows a small fracture in your wrist. That means the bone is broken, but the pieces are in the right place, so it should heal well.", "Distal radius fracture without displacement.", "Your bone is broken. Next.", "It's nothing, just a crack. Go home."],
      why: ["fracture = the bone is broken — пациенты часто не знают слово fracture. Добавьте хорошую новость.", "fracture = the bone is broken — науқастар fracture сөзін жиі білмейді. Жақсы жаңалықты қосыңыз."] }
  ],

  before: [
    { who: "Patient", line: "No, I don't have any metal in my body.", o: ["Do you have a pacemaker or any metal implants?", "Are you allergic to anything?", "How old are you?", "Does it hurt?"] },
    { who: "Doctor", line: "That's okay. We can give you something to help you relax, and you can talk to me during the scan.", o: ["I'm scared of small spaces.", "I have a pacemaker.", "My name is John Smith.", "I'm not pregnant."] },
    { who: "Patient", line: "Yes. Last time I got a rash after the contrast injection.", o: ["Have you ever had a reaction to contrast dye?", "Do you smoke?", "Are you claustrophobic?", "Can you lie on your back?"] },
    { who: "Doctor", line: "Good. Now breathe out and relax.", o: ["Breathe in deeply and hold your breath.", "Please lie down on the table.", "Do you have any questions?", "Hello, I'm Dr. Bekova."] }
  ],

  order: [
    "Hello, I'm Dr. Bekova, the radiologist. Can you confirm your name and date of birth?",
    "Before we start, do you have any metal in your body?",
    "Have you ever had an allergic reaction to contrast dye?",
    "The scan will take about fifteen minutes. Please lie still.",
    "I can see a small spot on your lung. We need a CT scan to look more closely.",
    "Your doctor will get the full report tomorrow."
  ],

  listen: [
    { f: "radio-l1", v: "am_michael", text: "I fell on my hand yesterday, and now my wrist is swollen and I can't move it.",
      o: ["Wrist pain and swelling after a fall", "Back pain", "A headache after a fall", "A swollen ankle"] },
    { f: "radio-l2", v: "bf_emma", text: "I'm really nervous. Last time I was in an MRI machine, I had a panic attack.",
      o: ["She is afraid of the MRI machine", "She is allergic to contrast", "She is pregnant", "She has metal in her body"] },
    { f: "radio-l3", v: "af_nicole", text: "Last year, after the contrast injection, I got itchy red spots all over my body.",
      o: ["She had an allergic reaction to contrast", "She has a skin infection", "She had a fracture", "She can't hold her breath"] },
    { f: "radio-l4", v: "bm_lewis", text: "My doctor said there's a shadow on my lung. Does that mean I have cancer?",
      o: ["He's worried the shadow is cancer", "He wants to stop smoking", "He has chest pain", "He wants a copy of his X-ray"] }
  ],

  reply: [
    { f: "radio-r1", v: "am_eric", text: "How long will the MRI take?",
      o: ["About twenty to thirty minutes. You'll hear loud knocking noises, but that's normal.", "Not long. Just lie down and you'll see.", "It depends on the protocol and the number of sequences.", "About an hour, and you can't move at all, not even a finger."] },
    { f: "radio-r2", v: "af_sarah", text: "I think I might be pregnant, but I'm not sure.",
      o: ["Thank you for telling me. Let's do a quick pregnancy test before the X-ray, just to be safe.", "Don't worry, X-rays are completely safe during pregnancy.", "Then we can't do any scans for you until after the baby is born.", "You should be sure about this before you come for an X-ray."] },
    { f: "radio-r3", v: "bm_george", text: "Can you tell me what you see on the screen?",
      o: ["I need some time to look at the images carefully. Your doctor will get my report and explain the results to you.", "I'm afraid it looks bad, but your doctor will tell you more.", "Sure. You see this grey area here? That's probably a tumor.", "I'm not allowed to talk to patients about their scans."] },
    { f: "radio-r4", v: "bf_isabella", text: "I feel warm all over. Is something wrong?",
      o: ["That's a normal feeling after the contrast injection. It will go away in a minute. Do you have any itching or trouble breathing?", "Yes, that's a serious allergic reaction. We need to stop the scan now.", "That's normal. Please don't talk, we're scanning now.", "Hmm, I'm not sure. Let me ask a nurse about it."] }
  ],

  speak: [
    { f: "radio-s1", sit: ["Пациент пришёл на МРТ головы. Представьтесь, проверьте имя и дату рождения, спросите про металл в теле и боязнь замкнутого пространства.", "Науқас бас МРТ-сына келді. Өзіңізді таныстырып, аты мен туған күнін тексеріп, денесінде металл бар-жоғын және тар жерден қорқатынын сұраңыз."],
      model: "Hello, I'm Dr. Bekova, the radiologist. Can you tell me your full name and date of birth, please? Thank you. Before the MRI, I need to ask you a few questions. Do you have any metal in your body, like a pacemaker or a metal plate? And do you feel uncomfortable in small spaces?" },
    { f: "radio-s2", sit: ["На рентгене лёгких — небольшое затемнение. Спокойно скажите, что нашли, и что нужна КТ.", "Өкпе рентгенінде кішкене қараю бар. Не тапқаныңызды және КТ керек екенін сабырмен айтыңыз."],
      model: "On your chest X-ray, I can see a small shadow on the right lung. It could be many things, for example an old infection. To understand it better, I'd like to do a CT scan. It gives us a more detailed picture." },
    { f: "radio-s3", sit: ["На снимке — перелом лучевой кости без смещения. Объясните пациенту понятными словами.", "Суретте кәрі жіліктің ығыспаған сынығы көрінеді. Науқасқа түсінікті сөзбен түсіндіріңіз."],
      model: "The X-ray shows a fracture in your wrist. That means the bone is broken. The good news is that the pieces are still in the right place. Your doctor will probably put on a cast, and it usually heals in about six weeks." }
  ]
});
