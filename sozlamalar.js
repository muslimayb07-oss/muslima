// SHU FAYLNI O‘ZINGIZGA MOSLANG.
// Fayllarni shu papkaga qo‘ying, masalan: media/muqova.jpg, media/showreel.mp4
const SOZLAMALAR = {
  showreel: "media/50433-720.mp4",    // bosh sahifadagi showreel videosi

  aloqa: {
    telegram: "https://t.me/lalimaai",
    telegramQR: "media/telegram-qr.png", // tugma bosilganda ko‘rinadigan QR kod
    instagram: "", // masalan: "https://instagram.com/foydalanuvchi_nomi"
    email: "muslimayb.07@gmail.com"
  },

  // Hozirgi videolar Mixkit, Pixabay va Wikimedia Commons dan olingan namunalar. O‘zingiznikini qo‘yganda "namuna: true" ni o‘chiring.
  // muqova: rasm fayli, video: video fayli. Bo‘sh qolsa gradient ko‘rinadi.
  // Xabar namunasi: [ismingiz] ni mijoz o‘zi to‘ldiradi
  xabar: {
    mavzu: "Video buyurtma",
    xizmatlar: ["AI video", "Multik", "Reklama roligi", "Motion video", "Rasmlarni jonlashtirish", "Poster"]
  },

  loyihalar: [
    { nom: "Multik", izoh: "Qisqa multfilm hikoya", muqova: "", video: "media/multik.mp4", ranglar: ["violet", "pink"] },
    { nom: "Reklama roligi", izoh: "Mahsulot uchun jalb qiluvchi rolik", muqova: "", video: "media/reklama.mp4", ranglar: ["orange", "pink"] },
    { nom: "Motion video", izoh: "Kinetik matn va silliq o‘tishlar", muqova: "", video: "media/motion.mp4", ranglar: ["ink", "violet"] },
    { nom: "Rasmlarni jonlashtirish", izoh: "Oddiy rasmdan jonli video", muqova: "", video: "media/jonlashtirish.mp4", ranglar: ["orange", "violet"] },
    { nom: "Poster", izoh: "Reklama va e’lon posterlari", muqova: "media/poster.jpg", rasm: true, video: "", ranglar: ["pink", "violet"] }
  ]
};
