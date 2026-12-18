/* Speaking Club — домашнее задание: маммология. Устройство как в ent.js */
(window.CLUB = window.CLUB || []).push({
  id: "mammo", icon: "🎗️", en: "Breast specialist",
  name: ["Маммолог", "Маммолог"],
  doctor: "Dr. Seitkali", dv: "af_heart",

  vocab: [
    ["breast", "молочная железа, грудь", "сүт безі, кеуде"],
    ["lump", "уплотнение, узел", "түйін"],
    ["nipple", "сосок", "емізік"],
    ["nipple discharge", "выделения из соска", "емізіктен бөлінді шығуы"],
    ["armpit", "подмышка", "қолтық"],
    ["tender", "болезненный при касании", "басқанда ауыратын"],
    ["mammogram", "маммограмма", "маммограмма"],
    ["ultrasound", "УЗИ", "УДЗ"],
    ["biopsy", "биопсия", "биопсия"],
    ["benign", "доброкачественный", "қатерсіз"],
    ["period", "месячные, менструация", "етеккір"],
    ["family history", "болезни у родственников", "туыстарындағы аурулар"]
  ],

  gaps: [
    { s: "I found a ___ in my left breast while I was in the shower.", o: ["lump", "nipple", "period", "scan"] },
    { s: "My breasts feel sore and ___ before my period.", o: ["tender", "benign", "hoarse", "blocked"] },
    { s: "Have you noticed any ___ from the nipple, like fluid or blood?", o: ["discharge", "lump", "biopsy", "armpit"] },
    { s: "We'll take a small piece of tissue with a needle. This is called a ___.", o: ["biopsy", "mammogram", "cyst", "period"] },
    { s: "Good news — the lump is ___. It's not cancer.", o: ["benign", "malignant", "painful", "pregnant"] },
    { s: "When was the first day of your last ___?", o: ["period", "mammogram", "biopsy", "lump"] }
  ],

  phrases: [
    { sit: ["Начало приёма: поздоровайтесь и представьтесь.", "Қабылдаудың басы: амандасып, өзіңізді таныстырыңыз."],
      o: ["Good morning, I'm Dr. Seitkali, a breast specialist. What would you like to talk about today?", "Undress, please.", "Why are you here?", "Show me the lump."],
      why: ["Представьтесь и дайте пациентке начать рассказ самой. Осмотр — потом и только с её согласия.", "Өзіңізді таныстырып, науқасқа өзі айтып беруге мүмкіндік беріңіз. Тексеру кейін және тек оның келісімімен."] },
    { sit: ["Деликатно попросите раздеться для осмотра.", "Тексеру үшін сыпайы түрде шешінуін сұраңыз."],
      o: ["I need to examine your breasts. Could you please undress to the waist? You can cover yourself with this sheet.", "Take off everything now.", "Show me your chest quickly.", "Undress, I'm a doctor, it's normal."],
      why: ["Объясните, зачем; попросите через Could you please…; предложите простыню.", "Не үшін екенін түсіндіріңіз; Could you please… арқылы сұраңыз; жаялық ұсыныңыз."] },
    { sit: ["Спросите, был ли рак груди у родственников.", "Туыстарында сүт безі қатерлі ісігі болған-болмағанын сұраңыз."],
      o: ["Has anyone in your family had breast or ovarian cancer?", "Is your family sick?", "Your mother had cancer, yes?", "Does cancer run?"],
      why: ["Has anyone in your family had…? — стандартный вопрос о семейном анамнезе.", "Has anyone in your family had…? — отбасылық анамнез туралы стандарт сұрақ."] },
    { sit: ["Узел гладкий и подвижный. Скажите о своём впечатлении, но объясните, что нужно УЗИ.", "Түйін тегіс әрі қозғалмалы. Өз ойыңызды айтып, бірақ УДЗ керек екенін түсіндіріңіз."],
      o: ["The lump feels smooth and moves easily, which is usually a good sign. But I'd like to do an ultrasound to check.", "It's definitely nothing.", "I'm sure it's cancer.", "The lesion is mobile with regular margins, BI-RADS 3."],
      why: ["usually a good sign — надежда без обещаний. But I'd like to… — объясняет, зачем обследование.", "usually a good sign — уәдесіз үміт. But I'd like to… — тексеру не үшін керек екенін түсіндіреді."] },
    { sit: ["Объясните, зачем нужна биопсия, не пугая пациентку.", "Науқасты қорқытпай, биопсия не үшін керек екенін түсіндіріңіз."],
      o: ["We need a biopsy to know exactly what this is. It doesn't mean it's cancer — it's the only way to be sure.", "A biopsy is for cancer patients.", "We do a biopsy because it looks bad.", "You must do a biopsy. Don't ask why."],
      why: ["Скажите прямо, что биопсия — не приговор, а способ узнать точно.", "Биопсия үкім емес, нақты білудің жолы екенін тура айтыңыз."] },
    { sit: ["Объясните диагноз: фиброаденома.", "Диагнозды түсіндіріңіз: фиброаденома."],
      o: ["The results show it's a fibroadenoma. It's a benign lump, which means it's not cancer. It's very common in young women.", "It's a fibroadenoma. Bye.", "It's a benign neoplasm of fibroepithelial origin.", "It's probably nothing, maybe."],
      why: ["Название + benign = not cancer + «это часто бывает». Пациентка слышит главное: это не рак.", "Атауы + benign = not cancer + «бұл жиі кездеседі». Науқас ең бастысын естиді: бұл қатерлі ісік емес."] }
  ],

  before: [
    { who: "Patient", line: "About two weeks ago. I noticed it in the shower.", o: ["When did you first notice the lump?", "Where is the lump?", "Does it hurt?", "Do you have children?"] },
    { who: "Patient", line: "Yes, my mother had breast cancer when she was fifty.", o: ["Has anyone in your family had breast cancer?", "Do you smoke?", "Are you married?", "Is it painful?"] },
    { who: "Doctor", line: "I understand. Waiting for results is hard. We'll call you as soon as they're ready.", o: ["I'm so scared. When will I know the results?", "Thank you, goodbye.", "I have pain here.", "My periods are regular."] },
    { who: "Doctor", line: "That's normal for many women. Does it change during your cycle?", o: ["My breasts get very sore before my period.", "I found a hard lump last week.", "My mother had cancer.", "I'm 35 years old."] }
  ],

  order: [
    "Hello, I'm Dr. Seitkali. What brings you in today?",
    "I found a lump in my right breast.",
    "When did you first notice it?",
    "I'd like to examine you now. Is that okay?",
    "It feels like a cyst, but I'd like to do an ultrasound to be sure.",
    "Do you have any questions for me?"
  ],

  listen: [
    { f: "mammo-l1", v: "af_sarah", text: "Two weeks ago I found a small lump in my right breast. It doesn't hurt, but I'm really worried.",
      o: ["A painless lump in the right breast", "Pain in both breasts", "Nipple discharge", "A swollen arm"] },
    { f: "mammo-l2", v: "bf_emma", text: "Every month, just before my period, both my breasts become very painful and swollen.",
      o: ["Breast pain before her period", "A hard lump that is growing", "Pain after an injury", "Bleeding from the nipple"] },
    { f: "mammo-l3", v: "af_nicole", text: "I've noticed some bloody discharge from my left nipple. It's happened three or four times.",
      o: ["Bloody nipple discharge", "A rash on the breast", "A painful armpit", "A missed period"] },
    { f: "mammo-l4", v: "bf_isabella", text: "My mother and my sister both had breast cancer, and I'd like to know if I should start screening.",
      o: ["She wants screening because of her family history", "She has found a lump", "She wants her biopsy results", "She has breast pain"] }
  ],

  reply: [
    { f: "mammo-r1", v: "af_jessica", text: "Is it cancer? Please tell me the truth.",
      o: ["I can't tell you yet, and I don't want to guess. The ultrasound and the biopsy will give us a clear answer.", "Honestly, it looks like cancer to me, but let's wait for the biopsy.", "Don't worry, I'm sure it's nothing serious. Young women rarely get cancer.", "I can't tell you anything. Please ask your family doctor."] },
    { f: "mammo-r2", v: "bf_alice", text: "I'm too embarrassed to be examined.",
      o: ["That's completely understandable. I'll explain everything before I do it, and you can ask me to stop at any time.", "There's nothing to be embarrassed about. I see hundreds of patients every week.", "Okay, then we can skip the examination and just do an ultrasound.", "I'm a doctor, so you don't need to feel embarrassed with me."] },
    { f: "mammo-r3", v: "af_sarah", text: "My friend said mammograms are very painful.",
      o: ["It can be uncomfortable for a few seconds because we press the breast, but it's quick, and most women find it okay.", "No, mammograms are never painful. Your friend is wrong.", "Yes, it's very painful, but you have to do it anyway.", "Pain is subjective. Everyone has a different pain threshold."] },
    { f: "mammo-r4", v: "bf_emma", text: "So the lump is benign. Do I need to have it removed?",
      o: ["Not always. If it doesn't grow or bother you, we can just check it again in six months.", "Yes, all breast lumps should be removed as soon as possible.", "It's your choice. You can remove it or not, it doesn't matter.", "No, never. Benign lumps don't need any follow-up."] }
  ],

  speak: [
    { f: "mammo-s1", sit: ["Пациентка 35 лет нашла уплотнение в груди и очень волнуется. Поздоровайтесь, представьтесь, успокойте её и спросите, когда она его заметила.", "35 жастағы науқас кеудесінен түйін тауып, қатты уайымдап отыр. Амандасып, өзіңізді таныстырып, оны тыныштандырып, түйінді қашан байқағанын сұраңыз."],
      model: "Hello, I'm Dr. Seitkali, a breast specialist. Please sit down. I can see that you're worried, and that's completely normal. Let's talk about it together. When did you first notice the lump?" },
    { f: "mammo-s2", sit: ["При осмотре узел гладкий и подвижный. Скажите, что это похоже на доброкачественное образование, но нужно УЗИ.", "Тексергенде түйін тегіс әрі қозғалмалы. Бұл қатерсіз түзіліске ұқсайтынын, бірақ УДЗ керек екенін айтыңыз."],
      model: "The lump feels smooth, and it moves easily under my fingers. That usually means it's benign — not cancer. But to be sure, I'd like you to have an ultrasound today." },
    { f: "mammo-s3", sit: ["Биопсия показала фиброаденому. Объясните диагноз и что будет дальше.", "Биопсия фиброаденома екенін көрсетті. Диагнозды және әрі қарай не болатынын түсіндіріңіз."],
      model: "I have good news. The biopsy shows that the lump is a fibroadenoma. It's a benign lump, so it's not cancer. It's very common in young women. We don't need to remove it now. We'll check it again with an ultrasound in six months." }
  ]
});
