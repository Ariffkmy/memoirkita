import { createContext, useContext } from 'react'

const LangContext = createContext()

const strings = {
  brand: 'MemoirKita',
  tagline: 'Galeri Perkahwinan Langsung',
  subtitle: 'Setiap tetamu. Setiap senyuman.',
  desc: 'Dinding foto langsung, buku tetamu dan tayangan slaid untuk hari besar anda. Tetamu imbas QR di venue — tanpa app, tanpa log masuk. Anda kawal segalanya dari dashboard peribadi.',
  viewDemo: 'Lihat Demo Galeri',
  seePricing: 'Lihat Harga',
  featuresEyebrow: 'Apa yang anda dapat',
  featuresHeading: 'Semuanya untuk hari besar anda',
  feature1Title: 'Dinding Foto Langsung',
  feature1Desc: 'Setiap foto yang dimuat naik tetamu terus muncul di galeri kongsi, memenuhi ruang secara langsung sepanjang majlis.',
  feature2Title: 'Buku Tetamu & Ucapan',
  feature2Desc: 'Tetamu tinggalkan nama dan ucapan ikhlas bersama setiap foto — kenangan yang anda hargai lama selepas hari itu berlalu.',
  feature3Title: 'Imbas & Kongsi, Tanpa App',
  feature3Desc: 'Kod QR di venue sudah memadai. Tiada muat turun, tiada akaun — hanya kamera telefon dan detik yang bermakna.',
  feature4Title: 'Dashboard Peribadi Anda',
  feature4Desc: 'Luluskan, utamakan atau buang mana-mana foto bila-bila masa dari dashboard yang hanya boleh diakses anda dan pasangan.',
  howEyebrow: 'Cara ia berfungsi',
  howHeading: 'Tiga langkah ke galeri yang penuh',
  step1Title: 'Letakkan kod QR anda',
  step1Desc: 'Cetak pada kad meja, papan aluan, atau cenderahati di sekitar venue.',
  step2Title: 'Tetamu imbas dan kongsi',
  step2Desc: 'Mereka ambil foto, tambah ucapan, dan ia muncul di galeri dalam saat.',
  step3Title: 'Anda kawal dan kenang semula',
  step3Desc: 'Semak, utamakan dan muat turun setiap kenangan dari dashboard peribadi anda.',
  pricingEyebrow: 'Harga',
  pricingHeading: 'Harga',
  pricingDesc: 'Pilih pakej untuk galeri perkahwinan langsung anda. Bayar sekali, terus live.',
  usualPrice: 'Harga biasa',
  perDays: '/ 14 hari',
  purchasePackage: 'Beli Pakej',
  terms: 'Terma',
  privacy: 'Privasi',
  pricingPlans: [
    {
      name: 'Raja Sehari',
      usualPrice: 109,
      price: 89,
      features: ['1 galeri', 'Foto tanpa had / galeri', '5 templat cerita percuma', 'Pautan tetamu aktif 1 hari dari tarikh perkahwinan', 'Tiada tanda air'],
    },
    {
      name: 'Pengantin Baru',
      usualPrice: 99,
      price: 79,
      features: ['1 galeri', 'Foto tanpa had / galeri', '2 templat cerita percuma', 'Pautan tetamu aktif 1 hari dari tarikh perkahwinan', 'Tiada tanda air'],
    },
  ],
  ctaHeading: 'Bersedia untuk penuhkan galeri dengan kasih sayang?',
  ctaDesc: 'Sediakan acara anda dalam beberapa minit dan kongsi kod QR dengan tetamu.',
  shareWishes: 'Kongsi Ucapan',
  uploadPhoto: 'Muat Naik Foto',
  uploadHint: 'Tekan untuk ambil gambar atau pilih dari galeri',
  yourName: 'Nama Anda',
  partnerName: 'Nama Pasangan',
  date: 'Tarikh',
  venue: 'Tempat Majlis',
  yourMessage: 'Mesej Anda (pilihan)',
  send: 'Hantar',
  sending: 'Menghantar...',
  thankYou: 'Terima kasih, {name}! Foto anda telah ditambah.',
  dashboard: 'Dashboard',
  login: 'Log Masuk Pasangan',
  logout: 'Log Keluar',
  settings: 'Tetapan',
  gallery: 'Galeri',
  photos: 'foto',
  guests: 'tetamu',
  qrCode: 'Kod QR',
  downloadQR: 'Muat Turun QR',
  eventTitle: 'Tajuk Acara',
  coupleName: 'Nama Pasangan',
  eventDate: 'Tarikh Acara',
  welcomeMsg: 'Mesej Aluan',
  accentColor: 'Warna Aksen',
  save: 'Simpan',
  saved: 'Tetapan disimpan!',
  loading: 'Memuatkan...',
  noPhotos: 'Belum ada foto. Kongsikan kod QR dengan tetamu!',
  delete: 'Padam',
  approve: 'Luluskan',
  feature: 'Utamakan',
  allPhotos: 'Semua Foto',
  approved: 'Diluluskan',
  pending: 'Menunggu',
  createEvent: 'Cipta Acara',
  newEvent: 'Acara Baru',
  email: 'Emel',
  password: 'Kata Laluan',
  signIn: 'Log Masuk',
  signUp: 'Daftar',
  slug: 'URL Acara',
  admin: 'Admin',
  adminHeading: 'Gambaran Admin',
  totalEvents: 'Jumlah Acara',
  activeEvents: 'Acara Aktif',
  totalPhotos: 'Jumlah Foto',
  totalGuests: 'Jumlah Tetamu',
  allEvents: 'Semua Acara',
  noEventsYet: 'Belum ada acara dicipta.',
  inactive: 'Tidak Aktif',
  registerEvent: 'Daftar Acara Baru',
  editEvent: 'Sunting Acara',
  edit: 'Sunting',
  cancel: 'Batal',
  activate: 'Aktifkan',
  deactivate: 'Nyahaktifkan',
  activeEvent: 'Acara sedang aktif',
  activeEventHint: 'Acara tidak aktif disembunyikan daripada tetamu di pautan galeri awam.',
  confirmDeleteEvent: 'Padam "{name}" dan {count} fotonya? Tindakan ini tidak boleh dibatalkan.',
  sectionBasics: 'Butiran Acara',
  sectionCeremony: 'Maklumat Majlis',
  sectionLook: 'Rupa Galeri',
  venueName: 'Nama Tempat',
  venueAddress: 'Alamat Tempat',
  venueMapUrl: 'Pautan Peta (Google Maps / Waze)',
  ceremonyStart: 'Bermula',
  ceremonyEnd: 'Tamat',
  hostNames: 'Dijemput Oleh',
  hostNamesHint: 'cth. Encik & Puan Ahmad',
  contactPhone: 'Nombor Untuk Dihubungi',
  fontPair: 'Pasangan Fon',
  slugHint: 'Menukar ini merosakkan kod QR yang telah dicetak.',
  emailHint: 'Pasangan log masuk dengan emel ini.',
  getDirections: 'Dapatkan Arah',
  errors: {
    required: 'Ruangan ini wajib diisi',
    invalidEmail: 'Emel tidak sah',
    uploadFailed: 'Muat naik gagal. Sila cuba lagi.',
    authFailed: 'Emel atau kata laluan salah',
    slugRequired: 'URL acara wajib diisi',
    slugTaken: 'URL acara itu telah digunakan. Sila pilih yang lain.',
    saveFailed: 'Gagal menyimpan. Sila cuba lagi.',
  }
}

function t(key, params = {}) {
  let val = strings
  for (const k of key.split('.')) {
    val = val?.[k]
  }
  if (!val) return key
  if (typeof val !== 'string') return val
  return val.replace(/\{(\w+)\}/g, (match, name) =>
    name in params ? params[name] : match
  )
}

export function LangProvider({ children }) {
  return (
    <LangContext.Provider value={{ t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
