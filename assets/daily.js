// «Слово дня» на главной: фразы и правила. Каждый день показывается следующая фраза и следующее правило.
// Чтобы добавить своё, допишите строку в конец нужного списка.
// Фраза: en — по-английски, ru/kz — перевод, nru/nkz — когда говорить.
window.DS_PHRASES = [
  { en: "What brings you in today?", ru: "Что вас беспокоит?", kz: "Сізді не мазалайды?", nru: "Так начинают приём.", nkz: "Қабылдау осылай басталады." },
  { en: "When did it start?", ru: "Когда это началось?", kz: "Бұл қашан басталды?", nru: "Подходит к любой жалобе.", nkz: "Кез келген шағымға келеді." },
  { en: "Does the pain go anywhere else?", ru: "Боль куда-нибудь отдаёт?", kz: "Ауырсыну басқа жерге беріле ме?", nru: "Проще, чем radiate: пациент сразу поймёт.", nkz: "Radiate сөзінен оңай: науқас бірден түсінеді." },
  { en: "On a scale of 0 to 10, how bad is the pain?", ru: "Как сильно болит по шкале от 0 до 10?", kz: "0-ден 10-ға дейінгі шкала бойынша қаншалықты ауырады?", nru: "Вопрос о силе боли.", nkz: "Ауырсыну күші туралы сұрақ." },
  { en: "Does anything make it better or worse?", ru: "От чего становится легче или хуже?", kz: "Неден жеңілдейді немесе күшейеді?", nru: "Один вопрос вместо двух.", nkz: "Екі сұрақтың орнына біреу." },
  { en: "Are you allergic to anything?", ru: "У вас есть на что-нибудь аллергия?", kz: "Бірдеңеге аллергияңыз бар ма?", nru: "Спросите до назначения лекарства.", nkz: "Дәрі тағайындамас бұрын сұраңыз." },
  { en: "Are you on any medication?", ru: "Вы принимаете какие-нибудь лекарства?", kz: "Қандай да бір дәрі ішіп жүрсіз бе?", nru: "Be on medication значит принимать лекарства постоянно.", nkz: "Be on medication: дәріні тұрақты ішіп жүру." },
  { en: "It runs in the family.", ru: "Это у нас семейное.", kz: "Бұл біздің тұқымда бар.", nru: "Так пациент говорит о наследственной болезни.", nkz: "Науқас тұқым қуалайтын ауру туралы осылай айтады." },
  { en: "Take a deep breath in. And out.", ru: "Глубоко вдохните. И выдохните.", kz: "Терең дем алыңыз. Енді дем шығарыңыз.", nru: "Когда слушаете лёгкие.", nkz: "Өкпені тыңдағанда." },
  { en: "I'm going to listen to your chest.", ru: "Сейчас я вас послушаю.", kz: "Қазір сізді тыңдап көремін.", nru: "Chest подходит и для сердца, и для лёгких.", nkz: "Chest жүрекке де, өкпеге де келеді." },
  { en: "Tell me if it hurts when I press here.", ru: "Скажите, если будет больно, когда я нажму.", kz: "Осы жерді басқанда ауырса, айтыңыз.", nru: "При пальпации живота.", nkz: "Ішті пальпациялағанда." },
  { en: "Could you roll up your sleeve?", ru: "Закатайте, пожалуйста, рукав.", kz: "Жеңіңізді түріңізші.", nru: "Перед измерением давления или анализом крови.", nkz: "Қан қысымын өлшер немесе қан алар алдында." },
  { en: "You'll feel a sharp scratch.", ru: "Сейчас немного уколет.", kz: "Қазір сәл шаншып кетеді.", nru: "Так предупреждают об уколе в Великобритании.", nkz: "Ұлыбританияда ине саларда осылай ескертеді." },
  { en: "Your blood pressure is a bit high.", ru: "Давление у вас немного повышено.", kz: "Қан қысымыңыз сәл жоғары.", nru: "A bit смягчает новость.", nkz: "A bit хабарды жұмсартады." },
  { en: "We need to run some tests.", ru: "Нужно сдать несколько анализов.", kz: "Бірнеше талдау тапсыру керек.", nru: "Run tests: проводить обследование.", nkz: "Run tests: тексеру жүргізу." },
  { en: "Your test came back negative.", ru: "Ваш анализ отрицательный.", kz: "Талдауыңыздың нәтижесі теріс.", nru: "Came back значит «результат пришёл».", nkz: "Came back: «нәтижесі келді»." },
  { en: "Take one tablet twice a day after meals.", ru: "По одной таблетке два раза в день после еды.", kz: "Күніне екі рет, тамақтан кейін бір таблеткадан.", nru: "Готовая схема: меняйте числа и before / after.", nkz: "Дайын үлгі: сандарды және before / after сөзін ауыстырыңыз." },
  { en: "Come back if it gets worse.", ru: "Приходите, если станет хуже.", kz: "Нашарласа, қайта келіңіз.", nru: "Последняя фраза приёма.", nkz: "Қабылдаудың соңғы сөзі." },
  { en: "Do you have any questions for me?", ru: "У вас есть ко мне вопросы?", kz: "Маған сұрағыңыз бар ма?", nru: "Перед тем как отпустить пациента.", nkz: "Науқасты шығарып салар алдында." },
  { en: "She was admitted with chest pain.", ru: "Она поступила с болью в груди.", kz: "Ол кеудесі ауырып түсті.", nru: "Когда докладываете коллегам. Admitted with + жалоба.", nkz: "Әріптестерге баяндағанда. Admitted with + шағым." },
  { en: "He was discharged yesterday.", ru: "Его выписали вчера.", kz: "Оны кеше шығарды.", nru: "Discharge: выписать из больницы.", nkz: "Discharge: ауруханадан шығару." },
  { en: "I'd like a second opinion on this case.", ru: "Хочу узнать мнение коллеги об этом случае.", kz: "Осы жағдай бойынша әріптесімнің пікірін білгім келеді.", nru: "Когда советуетесь с другим врачом.", nkz: "Басқа дәрігермен ақылдасқанда." },
  { en: "Let's look at this slide.", ru: "Посмотрите на этот слайд.", kz: "Мына слайдқа қарайық.", nru: "На докладе.", nkz: "Баяндама кезінде." },
  { en: "That's a good question. Let me think.", ru: "Хороший вопрос. Дайте подумать.", kz: "Жақсы сұрақ. Ойланып көрейін.", nru: "Даёт пару секунд, когда спросили из зала.", nkz: "Залдан сұрақ қойғанда бірер секунд ұтасыз." }
];
// Правило: ru/kz — само правило, bad — ошибка, good — как правильно.
window.DS_RULES = [
  { ru: "He, she, the patient: has, а не have.", kz: "He, she, the patient: have емес, has.", bad: "The patient have a fever.", good: "The patient has a fever." },
  { ru: "После did глагол в обычной форме.", kz: "Did сөзінен кейін етістік бастапқы түрінде тұрады.", bad: "When did it started?", good: "When did it start?" },
  { ru: "Сколько времени длится: for. С какого момента: since.", kz: "Қанша уақыт бойы: for. Қай кезден бері: since.", bad: "I have had pain since three days.", good: "I have had pain for three days." },
  { ru: "Перед профессией нужен артикль a.", kz: "Мамандық алдында a артиклі керек.", bad: "I am doctor.", good: "I am a doctor." },
  { ru: "An ставим по звуку: X-ray начинается с «э».", kz: "An дыбысқа қарап қойылады: X-ray «э» дыбысынан басталады.", bad: "You need a X-ray.", good: "You need an X-ray." },
  { ru: "С днями недели: on.", kz: "Апта күндерімен: on.", bad: "The surgery is in Monday.", good: "The surgery is on Monday." },
  { ru: "Болит внутри: pain in.", kz: "Іште ауырса: pain in.", bad: "I have pain on my chest.", good: "I have pain in my chest." },
  { ru: "He, she, it: doesn't, а не don't.", kz: "He, she, it: don't емес, doesn't.", bad: "He don't smoke.", good: "He doesn't smoke." },
  { ru: "В вопросе нужен do или does.", kz: "Сұрақта do немесе does керек.", bad: "What you feel?", good: "What do you feel?" },
  { ru: "Agree уже глагол, am не нужен.", kz: "Agree етістік, am керек емес.", bad: "I am agree with you.", good: "I agree with you." },
  { ru: "После can нет to.", kz: "Can сөзінен кейін to қойылмайды.", bad: "Can you to walk?", good: "Can you walk?" },
  { ru: "Better уже значит «лучше», more не нужно.", kz: "Better «жақсырақ» деген сөз, more керек емес.", bad: "I feel more better today.", good: "I feel better today." },
  { ru: "Бросил что-то делать: stop + ing.", kz: "Бір әрекетті қойды: stop + ing.", bad: "He stopped to smoke last year.", good: "He stopped smoking last year." },
  { ru: "Прооперировали: was operated on. Слово on не теряем.", kz: "Операция жасалды: was operated on. On сөзін тастап кетпеңіз.", bad: "The patient was operated yesterday.", good: "The patient was operated on yesterday." },
  { ru: "Говорим, что где-то есть: there is.", kz: "Бір жерде бар екенін айтсақ: there is.", bad: "In the lung is a shadow.", good: "There is a shadow in the lung." },
  { ru: "Yesterday требует простого прошедшего.", kz: "Yesterday сөзімен жай өткен шақ қолданылады.", bad: "I have seen him yesterday.", good: "I saw him yesterday." },
  { ru: "Возраст перед словом: year без s.", kz: "Сөз алдындағы жас: year, s жалғанбайды.", bad: "A five-years-old boy.", good: "A five-year-old boy." },
  { ru: "После if нет will.", kz: "If сөзінен кейін will қойылмайды.", bad: "If the pain will get worse, call me.", good: "If the pain gets worse, call me." },
  { ru: "Зависит от: depend on, а не from.", kz: "Байланысты: depend from емес, depend on.", bad: "It depends from the dose.", good: "It depends on the dose." },
  { ru: "Discuss без about.", kz: "Discuss сөзінен кейін about керек емес.", bad: "We discussed about this case.", good: "We discussed this case." },
  { ru: "Advice и information не считаем: без an и без s.", kz: "Advice пен information саналмайды: an де, s те керек емес.", bad: "Let me give you an advice.", good: "Let me give you some advice." }
];
