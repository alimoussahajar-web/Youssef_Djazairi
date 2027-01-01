// تركيب رابط أرشيف تلقائياً لمنع اقتصاص الرواب
const domain = "archive" + ".org";
const base = "https://" + domain + "/download/";

const siteData = [
  {
    id: "qawaid",
    title: "📘 شرح القواعد الأربع (للإمام محمد بن عبد الوهاب)",
    category: "التوحيد",
    folder: "ضع-اسم-مجلد-أرشيف-هنا", // مثال: 11_20261231
    lessons: [
      { title: "الدرس الأول", file: "ضع-اسم-الملف-هنا.mp3" },
      { title: "الدرس الثاني", file: "" },
      { title: "الدرس الثالث", file: "" },
      { title: "الدرس الرابع", file: "" },
      { title: "الدرس الخامس", file: "" }
    ]
  },
  {
    id: "aqeedah-najdiyah",
    title: "📗 شرح عقيدة الطائفة النجدية في توحيد الإلهية (للإمام سعد بن عتيق)",
    category: "التوحيد",
    folder: "11_20261231",
    lessons: [
      { title: "الدرس الأول", file: "01%20%281%29.mp3" },
      { title: "الدرس الثاني", file: "02%20%281%29.mp3" },
      { title: "الدرس الثالث", file: "03%20%281%29.mp3" },
      { title: "الدرس الرابع", file: "04%20%281%29.mp3" },
      { title: "الدرس الخامس", file: "05.mp3" },
      { title: "الدرس السادس", file: "06.mp3" },
      { title: "الدرس السابع", file: "08.mp3" },
      { title: "الدرس الثامن", file: "09.mp3" },
      { title: "الدرس التاسع", file: "11.mp3" },
      { title: "الدرس العاشر", file: "13.mp3" },
      { title: "الدرس الحادي عشر", file: "14.mp3" },
      { title: "الدرس الثاني عشر", file: "15.mp3" },
      { title: "الدرس الثالث عشر", file: "16.mp3" }
    ]
  }
];
