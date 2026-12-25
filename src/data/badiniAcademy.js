// Arabic-script Badini (Northern Kurdish) teaching data.
// Arabic text is RTL; Latin transliteration and IPA are LTR.
export const BADINI_LETTERS = [
  {l:"ئ",n:"هەمزە",latin:"—",ipa:"—",kind:"carrier",join:"both",forms:["ئـ","ـئـ","ـئ"],ex:["ئەڤ","ئێک"]},
  {l:"ا",n:"ئەلیف",latin:"a",ipa:"/aː/",kind:"vowel",join:"right",forms:["ا","ـا"],ex:["ئاڤ","مال"]},
  {l:"ب",n:"بێ",latin:"b",ipa:"/b/",kind:"consonant",join:"both",forms:["بـ","ـبـ","ـب"],ex:["باش","باب"]},
  {l:"پ",n:"پێ",latin:"p",ipa:"/p/",kind:"consonant",join:"both",forms:["پـ","ـپـ","ـپ"],ex:["پەرتووک","پێنج"]},
  {l:"ت",n:"تێ",latin:"t",ipa:"/t/",kind:"consonant",join:"both",forms:["تـ","ـتـ","ـت"],ex:["تو","دەست"]},
  {l:"ج",n:"جیم",latin:"c",ipa:"/d͡ʒ/",kind:"consonant",join:"both",forms:["جـ","ـجـ","ـج"],ex:["جوان","حەج"]},
  {l:"چ",n:"چێ",latin:"ç",ipa:"/t͡ʃ/",kind:"consonant",join:"both",forms:["چـ","ـچـ","ـچ"],ex:["چاڤ","چوار"]},
  {l:"ح",n:"حا",latin:"ẖ",ipa:"/ħ/",kind:"consonant",join:"both",forms:["حـ","ـحـ","ـح"],ex:["حەفت","ڕوح"]},
  {l:"خ",n:"خا",latin:"x",ipa:"/x/",kind:"consonant",join:"both",forms:["خـ","ـخـ","ـخ"],ex:["خانی","خۆش"]},
  {l:"د",n:"دال",latin:"d",ipa:"/d/",kind:"consonant",join:"right",forms:["د","ـد"],ex:["دەهـ","دەست"]},
  {l:"ر",n:"را",latin:"r",ipa:"/ɾ/",kind:"consonant",join:"right",forms:["ر","ـر"],ex:["برا","دەر"]},
  {l:"ڕ",n:"ڕا",latin:"ř",ipa:"/r/",kind:"consonant",join:"right",forms:["ڕ","ـڕ"],ex:["ڕۆژ","ڕێک"]},
  {l:"ز",n:"زا",latin:"z",ipa:"/z/",kind:"consonant",join:"right",forms:["ز","ـز"],ex:["زانین","زێدە"]},
  {l:"ژ",n:"ژا",latin:"j",ipa:"/ʒ/",kind:"consonant",join:"right",forms:["ژ","ـژ"],ex:["ژن","ژین"]},
  {l:"س",n:"سین",latin:"s",ipa:"/s/",kind:"consonant",join:"both",forms:["سـ","ـسـ","ـس"],ex:["سێ","کەس"]},
  {l:"ش",n:"شین",latin:"ş",ipa:"/ʃ/",kind:"consonant",join:"both",forms:["شـ","ـشـ","ـش"],ex:["شەڤ","باش"]},
  {l:"ع",n:"عەین",latin:"‘",ipa:"/ʕ, ʔ/",kind:"consonant",join:"both",forms:["عـ","ـعـ","ـع"],ex:["عەرد","سەعات"]},
  {l:"غ",n:"غەین",latin:"ẍ",ipa:"/ɣ/",kind:"consonant",join:"both",forms:["غـ","ـغـ","ـغ"],ex:["غەریب","داغ"]},
  {l:"ف",n:"فا",latin:"f",ipa:"/f/",kind:"consonant",join:"both",forms:["فـ","ـفـ","ـف"],ex:["فێر","کەف"]},
  {l:"ڤ",n:"ڤا",latin:"v",ipa:"/v/",kind:"consonant",join:"both",forms:["ڤـ","ـڤـ","ـڤ"],ex:["ڤیان","ئاڤ"]},
  {l:"ق",n:"قاف",latin:"q",ipa:"/q/",kind:"consonant",join:"both",forms:["قـ","ـقـ","ـق"],ex:["قەد","حەق"]},
  {l:"ک",n:"کاف",latin:"k",ipa:"/k/",kind:"consonant",join:"both",forms:["کـ","ـکـ","ـک"],ex:["کورد","کێک"]},
  {l:"گ",n:"گاف",latin:"g",ipa:"/ɡ/",kind:"consonant",join:"both",forms:["گـ","ـگـ","ـگ"],ex:["گەل","گەرم"]},
  {l:"ل",n:"لام",latin:"l",ipa:"/l/",kind:"consonant",join:"both",forms:["لـ","ـلـ","ـل"],ex:["لەش","گل"]},
  {l:"ڵ",n:"ڵامێ گران",latin:"ł",ipa:"/ɫ/",kind:"consonant",join:"both",forms:["ڵـ","ـڵـ","ـڵ"],ex:["ساڵ","دڵ"]},
  {l:"م",n:"میم",latin:"m",ipa:"/m/",kind:"consonant",join:"both",forms:["مـ","ـمـ","ـم"],ex:["مال","دەم"]},
  {l:"ن",n:"نون",latin:"n",ipa:"/n/",kind:"consonant",join:"both",forms:["نـ","ـنـ","ـن"],ex:["نان","ژن"]},
  {l:"ه",n:"هە",latin:"h",ipa:"/h/",kind:"consonant",join:"both",forms:["هـ","ـهـ","ـه"],ex:["هەڤال","هەشت"]},
  {l:"ە",n:"ئەی کورت",latin:"e",ipa:"/ɛ, ə/",kind:"vowel",join:"right",forms:["ە","ـە"],ex:["ئەڤ","شەڤ"]},
  {l:"و",n:"واو",latin:"w / u",ipa:"/w, u/",kind:"vowel",join:"right",forms:["و","ـو"],ex:["وەرە","کورد"]},
  {l:"وو",n:"واوا درێژ",latin:"û",ipa:"/uː/",kind:"vowel",join:"right",forms:["وو","ـوو"],ex:["پەرتووک","دوور"]},
  {l:"ۆ",n:"واوێ کراوە",latin:"o",ipa:"/oː/",kind:"vowel",join:"right",forms:["ۆ","ـۆ"],ex:["خۆش","ڕۆژ"]},
  {l:"ی",n:"یا",latin:"y / î",ipa:"/j, iː/",kind:"vowel",join:"both",forms:["یـ","ـیـ","ـی"],ex:["یار","ژین"]},
  {l:"ێ",n:"یایێ درێژ",latin:"ê",ipa:"/eː/",kind:"vowel",join:"both",forms:["ێـ","ـێـ","ـێ"],ex:["ئێک","کێ"]},
];

export const BADINI_VOWELS = [
  {arabic:"ا / ئا",latin:"a",example:"ئاڤ",meaning:"su"}, {arabic:"ە / ئە",latin:"e",example:"ئەڤ",meaning:"bu"},
  {arabic:"ـِ (هەندێ جاران نەنڤیسراو)",latin:"i",example:"بژین",meaning:"yaşamak"}, {arabic:"ی / ئی",latin:"î",example:"ژین",meaning:"yaşam"},
  {arabic:"ۆ / ئۆ",latin:"o",example:"ڕۆژ",meaning:"gün"}, {arabic:"و / ئو",latin:"u",example:"کورد",meaning:"Kürt"},
  {arabic:"وو / ئوو",latin:"û",example:"دوور",meaning:"uzak"}, {arabic:"ێ / ئێ",latin:"ê",example:"ئێک",meaning:"bir"},
];

export const BADINI_RULES = [
  {title:"ئاراستەیا نڤیسینێ",body:"نڤیسینا بادینی ب پیتێن عەرەبی ژ ڕاستێ بۆ چەپێیە. ژمارە و نڤیسینا لاتینی د ناڤ ڕستەیێ دا ئاراستەیا خۆ یا چەپ بۆ ڕاستێ دپارێزن."},
  {title:"پیتێن نەبەستراو",body:"ا، د، ر، ڕ، ز، ژ، و و ۆ ب پیتا پشتی خۆڤە نابەستن. لەورا پاش وان د ناڤ پەیڤێ دا بۆشاییەکا دیار دبیت."},
  {title:"ه و ە یەک نینن",body:"ه دەنگێ /h/ نیشان ددەت؛ ە دەنگدارە و زۆرجاران دەنگێ /e/ یان /ə/ نیشان ددەت. گوهۆڕینا وان واتایێ دگوهۆڕیت."},
  {title:"ئ د دەستپێکا دەنگدارێ دا",body:"ئەگەر پەیڤ ب دەنگدارێ دەست پێ بکەت، ئ وەک کورسییا دەنگدارێ دهێتە نڤیسین: ئا، ئە، ئێ، ئو، ئوو، ئۆ."},
  {title:"ر و ڕ",body:"ر زۆرجاران تاک‌لەرزەیە؛ ڕ دەنگەکێ بەهێزتر و دووبارە‌لەرزەدارە. ئەڤ دوو دەنگ د بادینی دا دکارن واتایێ بگوهۆڕن."},
  {title:"ل و ڵ",body:"ل دەنگەکێ باریکە؛ ڵ دەنگەکێ گرانە. د نڤیسینا فەرمی دا جوداکرنا وان گرنگە."},
];

export const BADINI_PRACTICE = [
  {q:"کیژ پیت دەنگێ /v/ نیشان ددەت؟",options:["ف","ڤ","و"],answer:"ڤ"},
  {q:"کیژ پەیڤ ب واتایا «su» یە؟",options:["ئاڤ","نان","شەڤ"],answer:"ئاڤ"},
  {q:"د «ڕۆژ» دا دەنگێ /o/ ب کیژ پیتێ هاتیە نڤیسین؟",options:["و","وو","ۆ"],answer:"ۆ"},
  {q:"کیژ رێز تەنێ پیتێن نەبەستراو هەیە؟",options:["ا، د، ر","ب، پ، ت","ک، گ، ل"],answer:"ا، د، ر"},
  {q:"کیژ نووسین دەنگێ /uː/ نیشان ددەت؟",options:["و","وو","ۆ"],answer:"وو"},
];
