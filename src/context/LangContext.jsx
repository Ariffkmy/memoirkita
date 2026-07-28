import { createContext, useContext } from 'react'

const LangContext = createContext()

const strings = {
  brand: 'MemoirKita',
  tagline: 'Live Wedding Gallery',
  subtitle: 'Every guest. Every smile.',
  desc: 'A live photo wall, guestbook and slideshow for your big day. Guests scan a QR at the venue — no app, no login. You curate everything from a private dashboard.',
  viewDemo: 'View Demo Gallery',
  seePricing: 'See Pricing',
  featuresEyebrow: 'What you get',
  featuresHeading: 'Everything for the big day',
  feature1Title: 'Live Photo Wall',
  feature1Desc: 'Every photo guests upload appears instantly on the shared gallery, filling up in real time as the celebration unfolds.',
  feature2Title: 'Guestbook & Wishes',
  feature2Desc: 'Guests leave their name and a heartfelt message alongside each photo — a keepsake you’ll treasure long after the day ends.',
  feature3Title: 'Scan & Share, No App',
  feature3Desc: 'A QR code at the venue is all it takes. No downloads, no accounts — just a phone camera and a moment worth keeping.',
  feature4Title: 'Your Private Dashboard',
  feature4Desc: 'Approve, feature or remove any photo at any time from a dashboard only you and your partner can access.',
  howEyebrow: 'How it works',
  howHeading: 'Three steps to a full gallery',
  step1Title: 'Place your QR code',
  step1Desc: 'Print it on table cards, the welcome sign, or favors around the venue.',
  step2Title: 'Guests scan and share',
  step2Desc: 'They snap a photo, add a wish, and it appears on the gallery in seconds.',
  step3Title: 'You curate and relive it',
  step3Desc: 'Review, feature and download every memory from your private dashboard.',
  pricingEyebrow: 'Pricing',
  pricingHeading: 'Pricing',
  pricingDesc: 'Choose a package for your live wedding gallery. Pay once, go live.',
  usualPrice: 'Usual price',
  perDays: '/ 14 days',
  purchasePackage: 'Purchase Package',
  terms: 'Terms',
  privacy: 'Privacy',
  pricingPlans: [
    {
      name: 'Raja Sehari',
      usualPrice: 109,
      price: 89,
      features: ['1 gallery', 'Unlimited photos / gallery', '5 free story templates', 'Guest link active 1 day from the wedding date', 'No watermark'],
    },
    {
      name: 'Pengantin Baru',
      usualPrice: 99,
      price: 79,
      features: ['1 gallery', 'Unlimited photos / gallery', '2 free story templates', 'Guest link active 1 day from the wedding date', 'No watermark'],
    },
  ],
  ctaHeading: 'Ready to fill your gallery with love?',
  ctaDesc: 'Set up your event in minutes and share the QR code with your guests.',
  shareWishes: 'Share Your Wishes',
  uploadPhoto: 'Upload Photo',
  uploadHint: 'Tap to take a photo or choose from gallery',
  yourName: 'Your Name',
  yourMessage: 'Your Message (optional)',
  send: 'Send',
  sending: 'Sending...',
  thankYou: 'Thank you, {name}! Your photo has been added.',
  dashboard: 'Dashboard',
  login: 'Couple Login',
  logout: 'Logout',
  settings: 'Settings',
  gallery: 'Gallery',
  photos: 'photos',
  guests: 'guests',
  qrCode: 'QR Code',
  downloadQR: 'Download QR',
  eventTitle: 'Event Title',
  coupleName: 'Couple Names',
  eventDate: 'Event Date',
  welcomeMsg: 'Welcome Message',
  accentColor: 'Accent Color',
  save: 'Save',
  saved: 'Settings saved!',
  loading: 'Loading...',
  noPhotos: 'No photos yet. Share the QR code with your guests!',
  delete: 'Delete',
  approve: 'Approve',
  feature: 'Feature',
  allPhotos: 'All Photos',
  approved: 'Approved',
  pending: 'Pending',
  createEvent: 'Create Event',
  newEvent: 'New Event',
  email: 'Email',
  password: 'Password',
  signIn: 'Sign In',
  signUp: 'Sign Up',
  slug: 'Event URL',
  admin: 'Admin',
  adminHeading: 'Admin Overview',
  totalEvents: 'Total Events',
  activeEvents: 'Active Events',
  totalPhotos: 'Total Photos',
  totalGuests: 'Total Guests',
  allEvents: 'All Events',
  noEventsYet: 'No events created yet.',
  inactive: 'Inactive',
  errors: {
    required: 'This field is required',
    invalidEmail: 'Invalid email',
    uploadFailed: 'Upload failed. Please try again.',
    authFailed: 'Invalid email or password',
  }
}

function t(key, params = {}) {
  let val = strings
  for (const k of key.split('.')) {
    val = val?.[k]
  }
  if (!val) return key
  if (params.name) return val.replace('{name}', params.name)
  return val
}

export function LangProvider({ children }) {
  return (
    <LangContext.Provider value={{ t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
