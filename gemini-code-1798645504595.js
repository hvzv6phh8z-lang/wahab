const categories = [
  { name: "الصحابة والصحابيات", icon: "🕌", color: "#0f766e" },
  { name: "حروف", icon: "🔤", color: "#1d4ed8" },
  { name: "ركز شوي", icon: "🎬", color: "#b91c1c" },
  { name: "وضح الصوت", icon: "🎙️", color: "#7c3aed" },
  { name: "وضح شوي", icon: "🌫️", color: "#4b5563" },
  { name: "بدون نقاط", icon: "✍️", color: "#0369a1" },
  { name: "خمن صورة", icon: "🖼️", color: "#c2410c" },
  { name: "ولا كلمة", icon: "📲", color: "#15803d" },
  { name: "المسلسلات العربية الكلاسيكية", icon: "🎭", color: "#a16207" },
  { name: "المسلسلات الأجنبية", icon: "🍿", color: "#be123c" },
  { name: "أسئلة عامة", icon: "🧠", color: "#4338ca" },
  { name: "خرائط ومعالم", icon: "🗺️", color: "#047857" },
  { name: "جغرافيا", icon: "🌍", color: "#0e7490" },
  { name: "جيولوجيا", icon: "🌋", color: "#9a3412" },
  { name: "علوم", icon: "🔬", color: "#6d28d9" },
  { name: "الرسل والأنبياء", icon: "📜", color: "#854d0e" },
  { name: "إسلاميات وفقه وسيرة", icon: "📿", color: "#166534" },
  { name: "الشعر النبطي والأدب العربي", icon: "🪶", color: "#92400e" },
  { name: "تاريخ العرب وأيامهم", icon: "⚔️", color: "#7f1d1d" },
  { name: "السيارات والميكانيكا", icon: "🚗", color: "#334155" },
  { name: "الرياضة وكرة القدم", icon: "⚽", color: "#15803d" },
  { name: "ألغاز وذكاء", icon: "🧩", color: "#5b21b6" },
  { name: "أمثال وحكم", icon: "💬", color: "#1e40af" },
  { name: "تقنية وألعاب فيديو", icon: "🎮", color: "#0f172a" },
  { name: "اختراعات واكتشافات", icon: "💡", color: "#ca8a04" }
];

function renderCategoryThumb(catObj) {
  const svg = `
    <svg width="88" height="88" viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg">
      <rect width="88" height="88" rx="18" fill="${catObj.color}" />
      <circle cx="44" cy="44" r="30" fill="rgba(255,255,255,0.14)" />
      <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" font-size="38">${catObj.icon}</text>
    </svg>`;
  document.getElementById("mediaArea").innerHTML = svg;
}