/* Speaking Club — домашнее задание: детская эндокринология. Устройство как в ent.js
   На приёме говорит в основном родитель, поэтому в упражнениях реплики родителя (Parent). */
(window.CLUB = window.CLUB || []).push({
  id: "endo", icon: "🧒", en: "Pediatric endocrinologist",
  name: ["Детский эндокринолог", "Балалар эндокринологы"],
  doctor: "Dr. Zhakupova", dv: "af_heart",

  vocab: [
    ["growth", "рост (процесс)", "өсу"],
    ["height", "рост (в сантиметрах)", "бой (сантиметрмен)"],
    ["weight loss", "потеря веса", "салмақ жоғалту"],
    ["thirsty", "испытывает жажду", "шөлдейді"],
    ["pee a lot", "часто мочиться", "жиі кіші дәретке бару"],
    ["blood sugar", "сахар крови", "қандағы қант"],
    ["insulin", "инсулин", "инсулин"],
    ["growth chart", "кривая роста (центильная таблица)", "өсу кестесі"],
    ["puberty", "половое созревание", "жыныстық жетілу"],
    ["thyroid", "щитовидная железа", "қалқанша без"],
    ["short for his age", "низкий для своего возраста", "жасына қарағанда бойы аласа"],
    ["finger prick", "укол в палец (взять кровь)", "саусақтан қан алу"]
  ],

  gaps: [
    { s: "My son is always ___. He drinks two or three liters of water a day.", o: ["thirsty", "tall", "hoarse", "numb"] },
    { s: "She is the shortest in her class. Is she too ___ for her age?", o: ["short", "tall", "old", "young"] },
    { s: "Your child's ___ sugar is very high. This can be a sign of diabetes.", o: ["blood", "food", "tea", "growth"] },
    { s: "Let's look at his ___ chart. It shows how he has grown over the years.", o: ["growth", "sugar", "school", "insulin"] },
    { s: "Type 1 diabetes means her body doesn't make enough ___.", o: ["insulin", "thyroid", "puberty", "height"] },
    { s: "Breast development at six years old is a sign of early ___.", o: ["puberty", "insulin", "diabetes", "thyroid"] }
  ],

  phrases: [
    { sit: ["Начало: мама пришла с ребёнком. Поздоровайтесь с обоими и представьтесь.", "Басы: анасы баласымен келді. Екеуімен де амандасып, өзіңізді таныстырыңыз."],
      o: ["Hello, I'm Dr. Zhakupova. And hi there, what's your name? So, what brings you both in today?", "Mother, what is the problem?", "Child, sit down and be quiet.", "Which hormone is wrong?"],
      why: ["Ребёнку тоже скажите пару слов — так ему спокойнее, и он охотнее даст себя осмотреть.", "Балаға да бір-екі сөз айтыңыз — сонда ол тынышталып, тексеруге оңай көнеді."] },
    { sit: ["Спросите про жажду и частое мочеиспускание, в том числе ночью.", "Шөлдеу және жиі кіші дәретке бару туралы сұраңыз, түнде де."],
      o: ["Has he been drinking more than usual? Does he need to go to the toilet a lot, even at night?", "Polyuria and polydipsia?", "Does he pee?", "Why does he drink so much?"],
      why: ["Родители не знают слов polyuria и polydipsia. Спрашивайте бытовыми словами: drink, go to the toilet.", "Ата-аналар polyuria, polydipsia сөздерін білмейді. Күнделікті сөздермен сұраңыз: drink, go to the toilet."] },
    { sit: ["Спросите о росте родителей.", "Ата-ананың бойын сұраңыз."],
      o: ["How tall are you and his father?", "Are you short?", "Is the father tall or no?", "What is your genetic height?"],
      why: ["How tall are you? — обычный вопрос о росте. «Are you short?» звучит обидно.", "How tall are you? — бой туралы қалыпты сұрақ. «Are you short?» ренжітеді."] },
    { sit: ["Скажите маме, что подозреваете диабет 1 типа.", "Анасына 1-типті диабетке күдіктенетініңізді айтыңыз."],
      o: ["His symptoms and the high blood sugar make me think this could be type 1 diabetes. We need a few more tests to be sure.", "He has diabetes because he eats too many sweets.", "He has type 1 DM with possible DKA.", "It's nothing. Kids drink a lot."],
      why: ["На чём основано подозрение + could be + какие нужны анализы.", "Күдік неге негізделген + could be + қандай анализ керек."] },
    { sit: ["Мама винит себя. Успокойте её.", "Анасы өзін кінәлап отыр. Оны тыныштандырыңыз."],
      o: ["This is not your fault. Type 1 diabetes is not caused by food or by anything you did.", "Yes, you should have noticed earlier.", "Too much sugar did this.", "Please don't cry."],
      why: ["Родители почти всегда думают, что виноваты сладости. Скажите прямо: это не так.", "Ата-аналар көбіне тәттіден деп ойлайды. Тура айтыңыз: олай емес."] },
    { sit: ["Объясните диагноз самому ребёнку (8 лет).", "Диагнозды баланың өзіне түсіндіріңіз (8 жаста)."],
      o: ["Your body has a helper called insulin. Right now it doesn't make enough, so we'll give you insulin to help you feel better.", "You have autoimmune destruction of your beta cells.", "You will be sick forever now.", "Ask your mom, she'll tell you."],
      why: ["Ребёнку — очень простыми словами и с хорошим концом: «чтобы тебе стало лучше».", "Балаға — өте қарапайым сөзбен және жақсы аяқталатындай: «саған жақсы болуы үшін»."] }
  ],

  before: [
    { who: "Parent", line: "Yes, he gets up two or three times every night to pee.", o: ["Does he need to go to the toilet at night?", "Does he sleep well?", "Is he tired?", "Does he eat breakfast?"] },
    { who: "Parent", line: "I'm 158 centimeters, and his father is about 170.", o: ["How tall are you and his father?", "How much does he weigh?", "When was he born?", "Does he play sports?"] },
    { who: "Doctor", line: "It's okay to feel upset. Many parents feel this way, and we'll support you.", o: ["I can't believe my daughter has diabetes. I feel terrible.", "Thank you, doctor.", "She drinks a lot of water.", "She's eight years old."] },
    { who: "Doctor", line: "That's a lot. And has he lost any weight?", o: ["He drinks about three liters of water a day.", "He is very tall.", "He's eight years old.", "He sleeps well."] }
  ],

  order: [
    "Hello, I'm Dr. Zhakupova. What brings you both in today?",
    "My son is always thirsty, and he's lost weight.",
    "How long has this been going on?",
    "I'd like to check his blood sugar with a small finger prick.",
    "His blood sugar is very high. I think this could be type 1 diabetes.",
    "This is not your fault. We'll learn how to manage it together."
  ],

  listen: [
    { f: "endo-l1", v: "af_sarah", text: "For the last month, my daughter has been drinking water all the time and waking up at night to pee. And she's lost weight.",
      o: ["Thirst, peeing a lot and weight loss", "Only wetting the bed", "Weight gain", "Stomach pain"] },
    { f: "endo-l2", v: "am_michael", text: "My son is eleven, but he's the shortest boy in his class. His friends are all much taller.",
      o: ["The boy is short for his age", "The boy is overweight", "The boy is always tired", "The boy has early puberty"] },
    { f: "endo-l3", v: "bf_emma", text: "My daughter is only seven, but I've noticed that her breasts are starting to develop.",
      o: ["Signs of early puberty", "A lump after an injury", "Late puberty", "Fast weight gain"] },
    { f: "endo-l4", v: "af_nicole", text: "He's gained a lot of weight this year, he's always tired, and he feels cold even in summer.",
      o: ["Weight gain, tiredness and feeling cold", "Weight loss and thirst", "Fever and cough", "Headaches and vomiting"] }
  ],

  reply: [
    { f: "endo-r1", v: "bf_isabella", text: "Did I give him diabetes because I let him eat sweets?",
      o: ["No, not at all. Type 1 diabetes isn't caused by sweets or by anything you did.", "Maybe a little. Too much sugar isn't good for children.", "Yes, a lot of sweets can cause diabetes in children.", "Let's not talk about the reasons. It doesn't matter now."] },
    { f: "endo-r2", v: "af_jessica", text: "Will she need injections for the rest of her life?",
      o: ["Yes, she'll need insulin every day. But many children learn to do it themselves, and they live full, active lives.", "No, only until her blood sugar is normal again.", "Yes, it's a very hard life, but you'll get used to it.", "Maybe not. A cure for diabetes will probably come in a few years."] },
    { f: "endo-r3", v: "am_eric", text: "Is my son going to be short like me?",
      o: ["Height depends partly on the parents, but not completely. Let's do an X-ray of his hand to see how much more he can grow.", "Yes, if the parents are short, the child is always short.", "Don't worry, boys grow a lot later. He'll be tall.", "His final height depends on his bone age and growth velocity."] },
    { f: "endo-r4", v: "af_sarah", text: "Can she still do sports with diabetes?",
      o: ["Yes, sports are great for her. We'll teach you how to check her blood sugar before and after exercise.", "No, sports are dangerous for children with diabetes.", "Yes, she can do any sport without any changes.", "Only light sports, like walking or chess."] }
  ],

  speak: [
    { f: "endo-s1", sit: ["Мама привела 9-летнего сына. Поздоровайтесь с обоими, представьтесь и расспросите о жалобах: жажда, мочеиспускание, вес.", "Анасы 9 жасар ұлын әкелді. Екеуімен амандасып, өзіңізді таныстырып, шағымдарын сұраңыз: шөлдеу, кіші дәрет, салмақ."],
      model: "Hello, I'm Dr. Zhakupova, a children's endocrinologist. Hi, what's your name? Nice to meet you. So, what brings you in today? Has he been drinking more than usual? Is he going to the toilet a lot? And has he lost any weight?" },
    { f: "endo-s2", sit: ["Сахар крови высокий. Скажите маме, что подозреваете диабет 1 типа и что нужны анализы.", "Қандағы қант жоғары. Анасына 1-типті диабетке күдіктенетініңізді және анализ керек екенін айтыңыз."],
      model: "His blood sugar is very high today. Together with the thirst and the weight loss, this makes me think he may have type 1 diabetes. We need to do some more blood tests today to be sure." },
    { f: "endo-s3", sit: ["Диагноз подтверждён. Объясните маме, что такое диабет 1 типа, что это не её вина и что будет дальше.", "Диагноз расталды. Анасына 1-типті диабеттің не екенін, бұл оның кінәсі емес екенін және әрі қарай не болатынын түсіндіріңіз."],
      model: "The tests show that your son has type 1 diabetes. This means his body doesn't make enough insulin, the hormone that controls blood sugar. This is not your fault, and it's not caused by sweets. He'll need insulin every day, and we'll teach you both how to do it. Many children with diabetes live completely normal lives." }
  ]
});
