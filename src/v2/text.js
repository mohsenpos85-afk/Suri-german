// UI strings for the 2.0 screens. Order: tr, en, es, uk, ar, fa, ku (Sorani), kmr (Kurmanji, Latin).
import { kuDialect } from "../data/kuDialects.js";
import { LANGS } from "./scenarios.js";

const S = {
  // navigation
  nHome: ["Ana Sayfa", "Home", "Inicio", "Головна", "الرئيسية", "خانه", "سەرەکی", "Mal"],
  nLearn: ["Öğren", "Learn", "Aprender", "Вчитися", "تعلّم", "یادگیری", "فێربوون", "Hînbûn"],
  nSpeak: ["Konuş", "Speak", "Hablar", "Говорити", "تحدّث", "مکالمه", "قسەکردن", "Axaftin"],
  nLife: ["Hayat", "Life", "Vida", "Життя", "الحياة", "زندگی", "ژیان", "Jiyan"],
  nProfile: ["Profil", "Profile", "Perfil", "Профіль", "الملف", "پروفایل", "پرۆفایل", "Profîl"],
  // onboarding
  obHello: ["Merhaba, ben Suri", "Hi, I'm Suri", "Hola, soy Suri", "Привіт, я Suri", "مرحبًا، أنا Suri", "سلام، من Suri هستم", "سڵاو، من Suriم", "Silav, ez Suri me"],
  obLang: ["Hangi dilde anlatayım?", "Which language should I explain in?", "¿En qué idioma te explico?", "Якою мовою пояснювати?", "بأي لغة أشرح لك؟", "به چه زبانی توضیح بدهم؟", "بە چ زمانێک ڕوونت بکەمەوە؟", "Bi kîjan zimanî vebêjim?"],
  obLevel: ["Almancan ne durumda?", "How is your German?", "¿Cómo es tu alemán?", "Який у тебе рівень німецької?", "ما مستواك في الألمانية؟", "آلمانی‌ات در چه حد است؟", "ئەڵمانییەکەت چۆنە؟", "Almaniya te çawa ye?"],
  obGoal: ["Ne için lazım?", "What do you need it for?", "¿Para qué lo necesitas?", "Для чого вона тобі?", "لماذا تحتاجها؟", "برای چه لازمش داری؟", "بۆ چی پێویستتە؟", "Ji bo çi ji te re lazim e?"],
  obGoalSub: ["Birden fazla seçebilirsin.", "You can pick more than one.", "Puedes elegir varias.", "Можна обрати кілька.", "يمكنك اختيار أكثر من واحد.", "می‌توانی چند مورد انتخاب کنی.", "دەتوانیت زیاتر لە یەک هەڵبژێریت.", "Tu dikarî ji yekê zêdetir hilbijêrî."],
  obTime: ["Günde kaç dakikan var?", "How many minutes a day?", "¿Cuántos minutos al día?", "Скільки хвилин на день?", "كم دقيقة لديك يوميًا؟", "روزی چند دقیقه وقت داری؟", "ڕۆژانە چەند خولەکت هەیە؟", "Rojê çend deqeyên te hene?"],
  obGo: ["Hemen başla", "Start now", "Empezar ya", "Почати зараз", "ابدأ الآن", "همین حالا شروع کن", "ئێستا دەست پێبکە", "Niha dest pê bike"],
  obNoAcc: ["Hesap gerekmez. İlerlemen bu cihazda saklanır.", "No account needed. Your progress stays on this device.", "Sin cuenta. Tu progreso se guarda en este dispositivo.", "Акаунт не потрібен. Прогрес зберігається на цьому пристрої.", "لا حاجة لحساب. يُحفظ تقدمك على هذا الجهاز.", "حساب لازم نیست. پیشرفتت روی همین دستگاه می‌ماند.", "هەژمار پێویست نییە. پێشکەوتنەکەت لەم ئامێرە دەمێنێتەوە.", "Hesab ne lazim e. Pêşketina te li ser vê cîhazê dimîne."],
  obHave: ["Zaten hesabım var", "I already have an account", "Ya tengo cuenta", "У мене вже є акаунт", "لدي حساب بالفعل", "حساب دارم", "هەژمارم هەیە", "Hesabê min heye"],
  next: ["Devam", "Continue", "Continuar", "Далі", "متابعة", "ادامه", "بەردەوامبە", "Berdewam"],
  back: ["Geri", "Back", "Atrás", "Назад", "رجوع", "بازگشت", "گەڕانەوە", "Vegere"],
  close: ["Kapat", "Close", "Cerrar", "Закрити", "إغلاق", "بستن", "داخستن", "Bigire"],
  lv0: ["Hiç bilmiyorum", "I'm just starting", "Empiezo de cero", "Починаю з нуля", "أبدأ من الصفر", "تازه شروع می‌کنم", "لە سفرەوە دەست پێدەکەم", "Ez nû dest pê dikim"],
  lvA1: ["Birkaç kelime biliyorum", "I know a few words", "Sé algunas palabras", "Знаю кілька слів", "أعرف بضع كلمات", "چند کلمه بلدم", "چەند وشەیەک دەزانم", "Ez çend peyvan dizanim"],
  lvA2: ["Basit cümle kurabiliyorum", "I can make simple sentences", "Hago frases sencillas", "Можу скласти прості речення", "أكوّن جملًا بسيطة", "جمله‌های ساده می‌سازم", "دەتوانم ڕستەی سادە دروست بکەم", "Ez dikarim hevokên hêsan çêkim"],
  lvB1: ["Günlük konularda konuşuyorum", "I can talk about everyday topics", "Hablo de temas cotidianos", "Говорю на щоденні теми", "أتحدث في المواضيع اليومية", "دربارهٔ موضوعات روزمره حرف می‌زنم", "دەربارەی بابەتە ڕۆژانەکان قسە دەکەم", "Ez li ser mijarên rojane diaxivim"],
  lvB2: ["Rahat konuşuyorum", "I speak comfortably", "Hablo con soltura", "Говорю вільно", "أتحدث بطلاقة", "راحت صحبت می‌کنم", "بە ئاسانی قسە دەکەم", "Ez bi rehetî diaxivim"],
  gDaily: ["Günlük Almanca", "Everyday German", "Alemán diario", "Щоденна німецька", "ألمانية يومية", "آلمانی روزمره", "ئەڵمانی ڕۆژانە", "Almaniya rojane"],
  gJob: ["İş bulmak", "Finding a job", "Encontrar trabajo", "Знайти роботу", "إيجاد عمل", "پیدا کردن کار", "دۆزینەوەی کار", "Dîtina kar"],
  gSpeak: ["Rahat konuşmak", "Speaking confidently", "Hablar con confianza", "Говорити впевнено", "التحدث بثقة", "با اطمینان حرف زدن", "بە متمانە قسەکردن", "Bi bawerî axaftin"],
  gDocs: ["Resmî işler ve belgeler", "Offices and documents", "Trámites y documentos", "Установи й документи", "الدوائر والمستندات", "اداره و مدارک", "فەرمانگە و بەڵگەنامە", "Dezgeh û belge"],
  gExam: ["Sınavı geçmek", "Passing an exam", "Aprobar un examen", "Скласти іспит", "اجتياز امتحان", "قبولی در امتحان", "دەرچوون لە تاقیکردنەوە", "Serkeftina di azmûnê de"],
  gLife: ["Kendi işimi kendim görmek", "Managing on my own", "Valerme por mí mismo", "Справлятися самостійно", "الاعتماد على نفسي", "مستقل بودن", "پشتبەستن بە خۆم", "Bi serê xwe karên xwe kirin"],
  min: ["dk", "min", "min", "хв", "د", "دقیقه", "خولەک", "deq"],
  // home
  hi: ["Merhaba", "Hello", "Hola", "Вітаю", "مرحبًا", "سلام", "سڵاو", "Silav"],
  have: ["{n} dakikam var", "I have {n} minutes", "Tengo {n} minutos", "Маю {n} хвилин", "لديّ {n} دقائق", "{n} دقیقه وقت دارم", "{n} خولەکم هەیە", "{n} deqeyên min hene"],
  haveSub: ["Kelime, dinleme, konuşma ve tekrar. Tek seferde biter.", "Words, listening, speaking and review. Done in one go.", "Palabras, escucha, habla y repaso. De una vez.", "Слова, слухання, говоріння й повторення. За один раз.", "كلمات واستماع وتحدث ومراجعة. دفعة واحدة.", "واژه، شنیدن، صحبت و مرور. یک‌جا تمام می‌شود.", "وشە، گوێگرتن، قسەکردن و پێداچوونەوە. بە یەکجار.", "Peyv, guhdarî, axaftin û dubarekirin. Bi carekê."],
  start: ["Başla", "Start", "Empezar", "Почати", "ابدأ", "شروع", "دەست پێبکە", "Dest pê bike"],
  doneToday: ["Bugün tamamlandı", "Done today", "Hecho hoy", "Сьогодні виконано", "تم اليوم", "امروز انجام شد", "ئەمڕۆ تەواو بوو", "Îro qediya"],
  todayLife: ["Yarın lazım olabilir", "You may need this tomorrow", "Quizá lo necesites mañana", "Може знадобитися завтра", "قد تحتاجه غدًا", "شاید فردا لازمت شود", "لەوانەیە سبەینێ پێویستت بێت", "Dibe ku sibê ji te re lazim be"],
  letter: ["Mektup geldi mi?", "Got a letter?", "¿Has recibido una carta?", "Отримав листа?", "وصلتك رسالة؟", "نامه‌ای رسیده؟", "نامەیەکت پێگەیشتووە؟", "Nameyek hat?"],
  letterSub: ["Belge Asistanı ne istediğini anlatır.", "The document assistant explains what it asks for.", "El asistente explica qué te piden.", "Помічник пояснить, чого від тебе хочуть.", "مساعد المستندات يشرح المطلوب.", "دستیار اسناد توضیح می‌دهد چه می‌خواهند.", "یاریدەدەری بەڵگەنامە ڕوونی دەکاتەوە چی داوا دەکرێت.", "Alîkarê belgeyan vedibêje ka çi tê xwestin."],
  mistakes: ["Hatalarım", "My mistakes", "Mis errores", "Мої помилки", "أخطائي", "اشتباه‌های من", "هەڵەکانم", "Şaşiyên min"],
  mistakesN: ["{n} tekrar bekliyor", "{n} to review", "{n} por repasar", "{n} на повторення", "{n} للمراجعة", "{n} مورد برای مرور", "{n} بۆ پێداچوونەوە", "{n} li benda dubarekirinê ne"],
  mistakes0: ["Tekrar bekleyen hata yok", "Nothing to review", "Nada por repasar", "Нічого повторювати", "لا شيء للمراجعة", "چیزی برای مرور نیست", "هیچ بۆ پێداچوونەوە نییە", "Tiştek ji bo dubarekirinê tune"],
  // life
  lifeT: ["Almanya'da Hayat", "Life in Germany", "Vida en Alemania", "Життя в Німеччині", "الحياة في ألمانيا", "زندگی در آلمان", "ژیان لە ئەڵمانیا", "Jiyana li Almanyayê"],
  lifeS: ["Gerçek bir durumu bugün dene, yarın kendin yap.", "Practise a real situation today, do it yourself tomorrow.", "Practica hoy una situación real y hazla tú mañana.", "Сьогодні потренуй реальну ситуацію, завтра зроби сам.", "تدرّب اليوم على موقف حقيقي وقم به بنفسك غدًا.", "امروز یک موقعیت واقعی را تمرین کن، فردا خودت انجامش بده.", "ئەمڕۆ دۆخێکی ڕاستەقینە تاقی بکەرەوە، سبەینێ خۆت بیکە.", "Îro rewşeke rastîn biceribîne, sibê bi xwe bike."],
  cAll: ["Hepsi", "All", "Todo", "Усе", "الكل", "همه", "هەموو", "Hemû"],
  cSaved: ["Kaydettiklerim", "Saved", "Guardado", "Збережене", "المحفوظ", "ذخیره‌شده", "پاشەکەوتکراو", "Tomarkirî"],
  c_health: ["Sağlık", "Health", "Salud", "Здоров'я", "الصحة", "سلامت", "تەندروستی", "Tenduristî"],
  c_work: ["İş", "Work", "Trabajo", "Робота", "العمل", "کار", "کار", "Kar"],
  c_gov: ["Resmî daire", "Offices", "Trámites", "Установи", "الدوائر", "اداره‌ها", "فەرمانگە", "Dezgeh"],
  c_home: ["Ev", "Housing", "Vivienda", "Житло", "السكن", "مسکن", "ماڵ", "Mal"],
  noSaved: ["Henüz kayıt yok. Yer imine dokunarak ekleyebilirsin.", "Nothing saved yet. Tap the bookmark to add one.", "Nada guardado. Toca el marcador para añadir.", "Ще нічого немає. Торкнись закладки.", "لا شيء محفوظ. اضغط على الإشارة للإضافة.", "هنوز چیزی ذخیره نشده. نشان را بزن.", "هێشتا هیچ پاشەکەوت نەکراوە. دەست لە نیشانەکە بدە.", "Hê tiştek tune. Li nîşanê bixe."],
  moreHelp: ["Diğer yardımcılar", "More help", "Más ayuda", "Ще допомога", "مساعدة أخرى", "کمک‌های دیگر", "یارمەتی زیاتر", "Alîkariya din"],
  lid: ["Vatandaşlık testi", "Citizenship test", "Test de ciudadanía", "Тест на громадянство", "اختبار الجنسية", "آزمون شهروندی", "تاقیکردنەوەی هاووڵاتیبوون", "Testa hemwelatîbûnê"],
  docs: ["Belge Asistanı", "Document assistant", "Asistente de documentos", "Помічник документів", "مساعد المستندات", "دستیار اسناد", "یاریدەدەری بەڵگەنامە", "Alîkarê belgeyan"],
  sIntro: ["Durum", "Situation", "Situación", "Ситуація", "الموقف", "موقعیت", "دۆخ", "Rewş"],
  sVocab: ["Kelimeler", "Words", "Palabras", "Слова", "الكلمات", "واژه‌ها", "وشەکان", "Peyv"],
  sDialog: ["Konuşma", "Dialogue", "Diálogo", "Діалог", "الحوار", "گفتگو", "گفتوگۆ", "Diyalog"],
  sSpeak: ["Sesli söyle", "Say it aloud", "Dilo en voz alta", "Скажи вголос", "قلها بصوت عالٍ", "بلند بگو", "بە دەنگ بیڵێ", "Bi deng bêje"],
  sTest: ["Kısa kontrol", "Quick check", "Repaso rápido", "Швидка перевірка", "اختبار قصير", "بررسی کوتاه", "پشکنینی کورت", "Kontrola kurt"],
  pick: ["Ne cevap verirsin?", "What do you reply?", "¿Qué respondes?", "Що відповіси?", "بماذا تجيب؟", "چه جواب می‌دهی؟", "چی وەڵام دەدەیتەوە؟", "Tu çi bersivê didî?"],
  meaning: ["Ne demek?", "What does it mean?", "¿Qué significa?", "Що це означає?", "ماذا يعني؟", "یعنی چه؟", "واتای چییە؟", "Tê wateya çi?"],
  hear: ["Dinle ve anlamını seç", "Listen and choose the meaning", "Escucha y elige el significado", "Послухай і вибери значення", "استمع واختر المعنى", "گوش کن و معنی را انتخاب کن", "گوێ بگرە و واتاکە هەڵبژێرە", "Guhdarî bike û wateyê hilbijêre"],
  right: ["Doğru", "Correct", "Correcto", "Правильно", "صحيح", "درست", "ڕاستە", "Rast"],
  notYet: ["Henüz değil", "Not yet", "Todavía no", "Ще ні", "ليس بعد", "هنوز نه", "هێشتا نا", "Hê na"],
  better: ["Daha iyisi:", "Better:", "Mejor:", "Краще:", "الأفضل:", "بهتر:", "باشتر:", "Çêtir:"],
  listen: ["Dinle", "Listen", "Escuchar", "Слухати", "استمع", "گوش بده", "گوێ بگرە", "Guhdarî bike"],
  slow: ["Yavaş", "Slow", "Lento", "Повільно", "ببطء", "آهسته", "هێواش", "Hêdî"],
  mic: ["Mikrofona söyle", "Say it into the microphone", "Dilo al micrófono", "Скажи в мікрофон", "قلها في الميكروفون", "در میکروفون بگو", "لە مایکرۆفۆن بیڵێ", "Di mîkrofonê de bêje"],
  micOn: ["Dinliyorum…", "Listening…", "Escuchando…", "Слухаю…", "أستمع…", "گوش می‌دهم…", "گوێ دەگرم…", "Guhdarî dikim…"],
  micGot: ["Anladığım:", "I heard:", "He entendido:", "Я почув:", "ما سمعته:", "شنیدم:", "بیستم:", "Min bihîst:"],
  micNote: ["Telaffuz notu değildir. Sadece hangi kelimelerin anlaşıldığını gösterir. Ses, tarayıcının konuşma hizmetine gider.", "This is not a pronunciation score. It only shows which words were understood. Audio goes to your browser's speech service.", "No es una nota de pronunciación. Solo muestra qué palabras se entendieron. El audio va al servicio de voz del navegador.", "Це не оцінка вимови. Показує лише, які слова розпізнано. Звук іде до мовної служби браузера.", "هذا ليس تقييمًا للنطق، بل يبيّن الكلمات المفهومة فقط. يُرسل الصوت إلى خدمة الكلام في المتصفح.", "این نمرهٔ تلفظ نیست؛ فقط کلمه‌های فهمیده‌شده را نشان می‌دهد. صدا به سرویس گفتار مرورگر می‌رود.", "ئەمە نمرەی دەربڕین نییە، تەنها ئەو وشانە پیشان دەدات کە تێگەیشتراون. دەنگ بۆ خزمەتگوزاری وێبگەڕەکە دەچێت.", "Ev ne nota bilêvkirinê ye. Tenê nîşan dide kîjan peyv hatin fêmkirin. Deng diçe xizmeta axaftinê ya gerokê."],
  said: ["Söyledim", "I said it", "Lo he dicho", "Я сказав", "قلتها", "گفتم", "گوتم", "Min got"],
  hard: ["Zorlandım", "That was hard", "Me costó", "Було важко", "كان صعبًا", "سخت بود", "قورس بوو", "Zor bû"],
  finish: ["Bitir", "Finish", "Terminar", "Завершити", "إنهاء", "پایان", "تەواو", "Biqedîne"],
  canDo: ["Bunu artık Almanca yapabilirsin:", "You can now do this in German:", "Ahora puedes hacer esto en alemán:", "Тепер ти можеш зробити це німецькою:", "يمكنك الآن فعل هذا بالألمانية:", "حالا می‌توانی این کار را به آلمانی انجام دهی:", "ئێستا دەتوانیت ئەمە بە ئەڵمانی بکەیت:", "Êdî tu dikarî vê bi almanî bikî:"],
  again: ["Tekrar et", "Practise again", "Repetir", "Повторити", "تدرّب مجددًا", "دوباره تمرین کن", "دووبارە", "Dîsa bike"],
  scoreL: ["{a} / {b} ilk denemede doğru", "{a} of {b} right first time", "{a} de {b} a la primera", "{a} з {b} з першого разу", "{a} من {b} من المحاولة الأولى", "{a} از {b} در بار اول", "{a} لە {b} لە یەکەم جاردا", "{a} ji {b} di cara yekem de"],
  tip: ["İyi bilmek için", "Good to know", "Conviene saber", "Варто знати", "من المفيد معرفته", "خوب است بدانی", "باشە بزانیت", "Baş e ku tu bizanî"],
  notAdvice: ["Alıştırma içeriğidir, hukuki veya tıbbi danışmanlık değildir.", "Practice content, not legal or medical advice.", "Contenido de práctica, no asesoramiento legal ni médico.", "Навчальний матеріал, а не юридична чи медична порада.", "محتوى تدريبي وليس استشارة قانونية أو طبية.", "محتوای تمرینی است، نه مشاورهٔ حقوقی یا پزشکی.", "ناوەڕۆکی ڕاهێنانە، ڕاوێژی یاسایی یان پزیشکی نییە.", "Naveroka ceribandinê ye, ne şîreta yasayî an tibî."],
  // session
  sesRev: ["Tekrar", "Review", "Repaso", "Повторення", "مراجعة", "مرور", "پێداچوونەوە", "Dubarekirin"],
  sesDone: ["Bugünlük tamam", "That's it for today", "Listo por hoy", "На сьогодні все", "انتهى تدريب اليوم", "برای امروز کافی است", "بۆ ئەمڕۆ تەواو", "Ji bo îro bes e"],
  sesUse: ["Bugün kullanabileceğin cümle", "A sentence you can use today", "Una frase para usar hoy", "Речення, яке згодиться сьогодні", "جملة يمكنك استخدامها اليوم", "جمله‌ای که امروز به کارت می‌آید", "ڕستەیەک کە ئەمڕۆ بەکاری دەهێنیت", "Hevokek ku tu îro dikarî bi kar bînî"],
  got: ["Biliyorum", "I know it", "Lo sé", "Знаю", "أعرفها", "بلدم", "دەیزانم", "Ez dizanim"],
  learnIt: ["Öğreniyorum", "Still learning", "Aprendiendo", "Ще вчу", "ما زلت أتعلم", "دارم یاد می‌گیرم", "هێشتا فێر دەبم", "Hîn dibim"],
  // mistakes
  mEmpty: ["Burası boş. Alıştırmalarda yanıldıkların otomatik olarak buraya gelir.", "Empty for now. What you get wrong in practice lands here.", "Vacío por ahora. Aquí llega lo que falles.", "Поки порожньо. Сюди потраплять твої помилки.", "فارغ الآن. تصل إليه أخطاؤك في التدريب.", "فعلاً خالی است. اشتباه‌های تمرین اینجا می‌آیند.", "ئێستا بەتاڵە. هەڵەکانت لە ڕاهێناندا دێنە ئێرە.", "Niha vala ye. Şaşiyên te yên ceribandinê tên vir."],
  mStart: ["Tekrara başla", "Start review", "Empezar repaso", "Почати повторення", "ابدأ المراجعة", "شروع مرور", "پێداچوونەوە دەست پێبکە", "Dest bi dubarekirinê bike"],
  mWhen: ["Doğru bildikçe aralık uzar: 1, 3, 7, 14 gün.", "Each right answer widens the gap: 1, 3, 7, 14 days.", "Cada acierto amplía el intervalo: 1, 3, 7, 14 días.", "Що більше правильних відповідей, то довша пауза: 1, 3, 7, 14 днів.", "كل إجابة صحيحة تطيل الفاصل: 1، 3، 7، 14 يومًا.", "با هر جواب درست فاصله بیشتر می‌شود: ۱، ۳، ۷، ۱۴ روز.", "بە هەر وەڵامێکی ڕاست ماوەکە زیاد دەبێت: ١، ٣، ٧، ١٤ ڕۆژ.", "Bi her bersiva rast navber dirêj dibe: 1, 3, 7, 14 roj."],
  mClear: ["Hepsini sil", "Delete all", "Borrar todo", "Видалити все", "حذف الكل", "حذف همه", "هەمووی بسڕەوە", "Hemûyan jê bibe"],
  mSure: ["Tekrar bas: silinsin", "Tap again to delete", "Toca otra vez para borrar", "Торкнись ще раз, щоб видалити", "اضغط ثانية للحذف", "برای حذف دوباره بزن", "دووبارە دایبگرە بۆ سڕینەوە", "Dîsa bixe ku were jêbirin"],
  del: ["Sil", "Delete", "Borrar", "Видалити", "حذف", "حذف", "سڕینەوە", "Jê bibe"],
  // speak
  spT: ["Kiminle konuşalım?", "Who do you want to talk to?", "¿Con quién quieres hablar?", "З ким поговоримо?", "مع من تريد أن تتحدث؟", "با چه کسی حرف بزنیم؟", "لەگەڵ کێ قسە بکەین؟", "Em bi kê re biaxivin?"],
  spGuided: ["Adım adım, internetsiz de çalışır", "Step by step, also works offline", "Paso a paso, también sin internet", "Крок за кроком, також без інтернету", "خطوة بخطوة، ويعمل دون إنترنت", "گام‌به‌گام، بدون اینترنت هم کار می‌کند", "هەنگاو بە هەنگاو، بێ ئینتەرنێتیش", "Gav bi gav, bê înternet jî dixebite"],
  spFree: ["Yapay zekâ ile serbest konuşma", "Free conversation with AI", "Conversación libre con IA", "Вільна розмова з ШІ", "محادثة حرة مع الذكاء الاصطناعي", "گفتگوی آزاد با هوش مصنوعی", "گفتوگۆی ئازاد لەگەڵ زیرەکی دەستکرد", "Axaftina azad bi AI re"],
  p_teacher: ["Öğretmen", "Teacher", "Profesora", "Вчителька", "معلّمة", "معلم", "مامۆستا", "Mamoste"],
  p_doctor: ["Doktor", "Doctor", "Médico", "Лікар", "طبيب", "دکتر", "پزیشک", "Doktor"],
  p_employer: ["İşveren", "Employer", "Jefe", "Роботодавець", "صاحب عمل", "کارفرما", "خاوەنکار", "Kardêr"],
  p_interviewer: ["İş görüşmesi", "Interviewer", "Entrevistador", "Рекрутер", "مُحاوِر", "مصاحبه‌گر", "چاوپێکەوتنکار", "Hevpeyvînkar"],
  p_landlord: ["Ev sahibi", "Landlord", "Casero", "Орендодавець", "مؤجر", "صاحب‌خانه", "خاوەن ماڵ", "Xwediyê malê"],
  p_office: ["Memur", "Public official", "Funcionaria", "Службовець", "موظف حكومي", "کارمند اداره", "فەرمانبەر", "Karmend"],
  p_shop: ["Satıcı", "Shop assistant", "Dependiente", "Продавець", "بائع", "فروشنده", "فرۆشیار", "Firoşkar"],
  p_friend: ["Arkadaş", "Friend", "Amiga", "Подруга", "صديق", "دوست", "هاوڕێ", "Heval"],
  typeDe: ["Almanca yaz…", "Write in German…", "Escribe en alemán…", "Пиши німецькою…", "اكتب بالألمانية…", "به آلمانی بنویس…", "بە ئەڵمانی بنووسە…", "Bi almanî binivîse…"],
  send: ["Gönder", "Send", "Enviar", "Надіслати", "إرسال", "ارسال", "ناردن", "Bişîne"],
  fix: ["Düzeltme", "Correction", "Corrección", "Виправлення", "تصحيح", "تصحیح", "ڕاستکردنەوە", "Rastkirin"],
  keepFix: ["Düzeltmeleri Hatalarım'a ekle", "Add corrections to My mistakes", "Añadir correcciones a Mis errores", "Додавати виправлення до помилок", "أضف التصحيحات إلى أخطائي", "تصحیح‌ها را به اشتباه‌های من اضافه کن", "ڕاستکردنەوەکان بخە ناو هەڵەکانم", "Rastkirinan li Şaşiyên min zêde bike"],
  clearChat: ["Sohbeti sil", "Delete chat", "Borrar chat", "Видалити чат", "حذف المحادثة", "حذف گفتگو", "گفتوگۆ بسڕەوە", "Axaftinê jê bibe"],
  eOff: ["Bu geliştirme kopyasında yapay zekâ bağlı değil. Adım adım konuşmalar çalışır.", "AI is not connected in this development copy. The step-by-step dialogues work.", "La IA no está conectada en esta copia de desarrollo. Los diálogos guiados funcionan.", "У цій тестовій копії ШІ не під'єднано. Покрокові діалоги працюють.", "الذكاء الاصطناعي غير متصل في نسخة التطوير هذه. الحوارات الموجهة تعمل.", "در این نسخهٔ آزمایشی هوش مصنوعی وصل نیست. گفتگوهای گام‌به‌گام کار می‌کنند.", "لەم کۆپییەی گەشەپێداندا زیرەکی دەستکرد بەستراو نییە. گفتوگۆ هەنگاو بە هەنگاوەکان کار دەکەن.", "Di vê kopiya geşepêdanê de AI ne girêdayî ye. Diyalogên gav bi gav dixebitin."],
  eSign: ["Yapay zekâ ile konuşmak için giriş yapmalısın.", "Sign in to talk to the AI.", "Inicia sesión para hablar con la IA.", "Увійди, щоб говорити з ШІ.", "سجّل الدخول للتحدث مع الذكاء الاصطناعي.", "برای گفتگو با هوش مصنوعی وارد شو.", "بۆ قسەکردن لەگەڵ زیرەکی دەستکرد بچۆ ژوورەوە.", "Ji bo axaftina bi AI re têkeve."],
  eLimit: ["Bugünkü mesaj hakkın bitti. Yarın devam edebilirsin.", "You have used today's messages. Continue tomorrow.", "Has usado los mensajes de hoy. Sigue mañana.", "Ліміт на сьогодні вичерпано. Продовжиш завтра.", "انتهت رسائل اليوم. تابع غدًا.", "پیام‌های امروز تمام شد. فردا ادامه بده.", "پەیامەکانی ئەمڕۆت تەواو بوون. سبەینێ بەردەوامبە.", "Peyamên te yên îro qediyan. Sibê berdewam bike."],
  eNet: ["Bağlantı kurulamadı. Biraz sonra tekrar dene.", "Could not connect. Try again shortly.", "No se pudo conectar. Inténtalo de nuevo.", "Не вдалося з'єднатися. Спробуй пізніше.", "تعذّر الاتصال. حاول بعد قليل.", "اتصال برقرار نشد. کمی بعد دوباره امتحان کن.", "پەیوەندی نەکرا. دواتر هەوڵ بدەوە.", "Têkilî çênebû. Paşê dîsa biceribîne."],
  left: ["Bugün {n} mesaj kaldı", "{n} messages left today", "Quedan {n} mensajes hoy", "Сьогодні залишилось {n}", "بقي {n} رسائل اليوم", "امروز {n} پیام مانده", "ئەمڕۆ {n} پەیام ماوە", "Îro {n} peyam mane"],
  // profile hub
  hub: ["Tüm bölümler", "Everything in Suri", "Todo en Suri", "Усі розділи", "كل الأقسام", "همهٔ بخش‌ها", "هەموو بەشەکان", "Hemû beş"],
  settings: ["Menü ve görünüm", "Menu and appearance", "Menú y apariencia", "Меню та вигляд", "القائمة والمظهر", "منو و ظاهر", "لیست و ڕووکار", "Menû û xuyang"],
  guest: ["Misafir olarak kullanıyorsun", "You are using Suri as a guest", "Usas Suri como invitado", "Ти користуєшся як гість", "أنت تستخدم التطبيق كضيف", "به‌عنوان مهمان استفاده می‌کنی", "وەک میوان بەکاری دەهێنیت", "Tu wek mêvan bi kar tînî"],
  guestS: ["Hesap açarsan ilerlemen başka cihazda da açılır.", "With an account your progress follows you to other devices.", "Con una cuenta tu progreso te sigue a otros dispositivos.", "З акаунтом прогрес буде на всіх пристроях.", "مع حساب ينتقل تقدمك إلى أجهزتك الأخرى.", "با حساب، پیشرفتت روی دستگاه‌های دیگر هم می‌آید.", "بە هەژمار پێشکەوتنەکەت لە ئامێرەکانی تریش دەبێت.", "Bi hesabê pêşketina te li cîhazên din jî heye."],
  mkAcc: ["Hesap oluştur", "Create account", "Crear cuenta", "Створити акаунт", "إنشاء حساب", "ساخت حساب", "دروستکردنی هەژمار", "Hesabekî çêke"],
  // redaction
  rT: ["Önce kişisel bilgileri kapat", "Cover personal details first", "Tapa primero los datos personales", "Спершу закрий особисті дані", "أخفِ البيانات الشخصية أولًا", "اول اطلاعات شخصی را بپوشان", "سەرەتا زانیارییە کەسییەکان بشارەوە", "Pêşî agahiyên kesane veşêre"],
  rS: ["Parmağınla ad, adres veya numaranın üstünü çiz. Kapattığın yerler gönderilmez.", "Drag over names, addresses or numbers. Covered parts are not sent.", "Arrastra sobre nombres, direcciones o números. Lo tapado no se envía.", "Проведи пальцем по імені, адресі чи номеру. Закрите не надсилається.", "اسحب إصبعك فوق الاسم أو العنوان أو الرقم. لا يُرسل ما تخفيه.", "روی نام، آدرس یا شماره بکش. بخش پوشانده فرستاده نمی‌شود.", "پەنجەت بەسەر ناو، ناونیشان یان ژمارەدا بهێنە. بەشە شاراوەکان نانێردرێن.", "Tiliya xwe li ser nav, navnîşan an hejmarê bikişîne. Cihên veşartî nayên şandin."],
  rUndo: ["Geri al", "Undo", "Deshacer", "Скасувати", "تراجع", "واگرد", "گەڕاندنەوە", "Vegerîne"],
  rSend: ["Bu haliyle açıkla", "Explain it like this", "Explicar así", "Пояснити так", "اشرحها هكذا", "همین‌طور توضیح بده", "بەم شێوەیە ڕوونی بکەرەوە", "Bi vî awayî vebêje"],
  cancel: ["Vazgeç", "Cancel", "Cancelar", "Скасувати", "إلغاء", "لغو", "پاشگەزبوونەوە", "Betal bike"],
  startOver: ["Dil, seviye ve hedefi değiştir", "Change language, level and goals", "Cambiar idioma, nivel y objetivos", "Змінити мову, рівень і цілі", "تغيير اللغة والمستوى والأهداف", "تغییر زبان، سطح و هدف‌ها", "گۆڕینی زمان، ئاست و ئامانج", "Ziman, ast û armancan biguherîne"],
};
export const KEYS = Object.keys(S);
export const RAW = S;

// "ku" + Kurmanji dialect uses the Latin-script column; Badini falls back to Sorani (both Arabic script).
export function langIndex(lang) {
  if (lang === "ku" && kuDialect() === "kurmanji") return 7;
  const i = LANGS.indexOf(lang);
  return i < 0 ? 1 : i;
}
export const isRtl = (lang) => ["ar", "fa"].includes(lang) || (lang === "ku" && kuDialect() !== "kurmanji");
export const pickT = (arr, lang) => (arr ? arr[langIndex(lang)] || arr[1] : "");
export const makeT = (lang, idx = langIndex(lang)) => (key, vars) => {
  let v = (S[key] && (S[key][idx] || S[key][1])) || key;
  if (vars) for (const k of Object.keys(vars)) v = v.replace(`{${k}}`, vars[k]);
  return v;
};
