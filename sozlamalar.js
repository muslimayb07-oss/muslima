// SHU FAYLNI O‘ZINGIZGA MOSLANG.
// Fayllarni shu papkaga qo‘ying, masalan: media/muqova.jpg, media/showreel.mp4
const SOZLAMALAR = {
  showreel: "media/50433-720.mp4",    // bosh sahifadagi showreel videosi

  aloqa: {
    telegram: "https://t.me/+998916675811",
    telegramQR: "media/telegram-qr.png", // tugma bosilganda ko‘rinadigan QR kod
    instagram: "", // masalan: "https://instagram.com/foydalanuvchi_nomi"
    email: "muslimayb.07@gmail.com"
  },

  // Hozirgi videolar Mixkit, Pixabay va Wikimedia Commons dan olingan namunalar. O‘zingiznikini qo‘yganda "namuna: true" ni o‘chiring.
  // muqova: rasm fayli, video: video fayli. Bo‘sh qolsa gradient ko‘rinadi.
  loyihalar: [
    { nom: "Multik", izoh: "", muqova: "", video: "media/multik.mp4", ranglar: ["violet", "pink"] },
    { nom: "Reklama roligi", izoh: "", muqova: "", video: "media/reklama.mp4", ranglar: ["orange", "pink"] },
    { nom: "Motion video", izoh: "", muqova: "", video: "media/motion.mp4", ranglar: ["ink", "violet"] },
    { nom: "Rasmlarni jonlashtirish", izoh: "", muqova: "", video: "media/jonlashtirish.mp4", ranglar: ["orange", "violet"] },
    { nom: "Poster", izoh: "", muqova: "media/poster.jpg", rasm: true, video: "", ranglar: ["pink", "violet"] }
  ]
};
