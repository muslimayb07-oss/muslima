// SHU FAYLNI O‘ZINGIZGA MOSLANG.
// Fayllarni shu papkaga qo‘ying, masalan: media/muqova.jpg, media/showreel.mp4
const SOZLAMALAR = {
  showreel: "media/50433-720.mp4",    // bosh sahifadagi showreel videosi

  aloqa: {
    telegram: "",  // masalan: "https://t.me/foydalanuvchi_nomi"
    instagram: "", // masalan: "https://instagram.com/foydalanuvchi_nomi"
    email: ""      // masalan: "ism@example.com"
  },

  // Hozirgi videolar Mixkit, Pixabay va Wikimedia Commons dan olingan namunalar. O‘zingiznikini qo‘yganda "namuna: true" ni o‘chiring.
  // muqova: rasm fayli, video: video fayli. Bo‘sh qolsa gradient ko‘rinadi.
  loyihalar: [
    { nom: "Do‘stlar sayri", izoh: "AI video • Pixar uslubi", muqova: "", video: "media/285840-720.mp4", namuna: true, ranglar: ["violet", "pink"] },
    { nom: "Atir reklamasi", izoh: "Reklama roligi", muqova: "", video: "media/257927-720.mp4", namuna: true, ranglar: ["orange", "pink"] },
    { nom: "Raqamli qiyofa", izoh: "Motion grafika", muqova: "", video: "media/159949-small.mp4", namuna: true, ranglar: ["ink", "violet"] },
    { nom: "Modniy mushuk", izoh: "3D animatsiya", muqova: "", video: "media/335327-720.mp4", namuna: true, ranglar: ["pink", "orange"] },
    { nom: "Sayohat lavhasi", izoh: "Montaj", muqova: "", video: "media/51500-720.mp4", namuna: true, ranglar: ["violet", "ink"] },
    { nom: "Cho‘qqi sari", izoh: "Motivatsion Shorts", muqova: "", video: "media/329841-small.mp4", namuna: true, ranglar: ["orange", "violet"] }
  ]
};
