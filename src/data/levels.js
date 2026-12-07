export const LEVELS = [
  { id: "A1", label: "سەرەتایی",  labelTr: "Başlangıç",  labelEn: "Beginner",           labelAr: "مبتدئ", labelUk: "Початковий", labelFa: "مبتدی", color: "#C84F0A" },
  { id: "A2", label: "بنەڕەتی",   labelTr: "Temel",       labelEn: "Elementary",         labelAr: "أساسي", labelUk: "Елементарний", labelFa: "مقدماتی", color: "#A83E06" },
  { id: "B1", label: "ناوەند",    labelTr: "Orta",        labelEn: "Intermediate",       labelAr: "متوسط", labelUk: "Середній", labelFa: "متوسط", color: "#6A7A2E" },
  { id: "B2", label: "پێشکەوتوو", labelTr: "İleri",      labelEn: "Upper Intermediate", labelAr: "متقدم", labelUk: "Вище середнього", labelFa: "فوق متوسط", color: "#4F5B26" },
  { id: "C1", label: "پیشەیی",   labelTr: "İleri Düzey", labelEn: "Advanced",           labelAr: "متمكن", labelUk: "Просунутий", labelFa: "پیشرفته", color: "#C8201A" },
  { id: "C2", label: "مامۆستایی", labelTr: "Ustalık",    labelEn: "Mastery",            labelAr: "إتقان", labelUk: "Досконалий", labelFa: "استادی", color: "#A5001C" },
];
export const levelColor = (id) => (LEVELS.find((l) => l.id === id) || {}).color || "#71717A";
