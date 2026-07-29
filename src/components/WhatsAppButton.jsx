const WHATSAPP_NUMBER = '601129947089'
const WHATSAPP_MESSAGE = 'Salam/hi , saya berminat untuk tahu lebih lanjut tentang Memoirkita'

const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi kami di WhatsApp"
      title="Hubungi kami di WhatsApp"
    >
      <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.02 8.84 3.02 16.02c0 2.29.6 4.53 1.75 6.5L3 29l6.65-1.74a13 13 0 0 0 6.39 1.66h.01c7.18 0 13.02-5.84 13.02-13.02A12.94 12.94 0 0 0 25.25 6.8 12.94 12.94 0 0 0 16.04 3zm0 23.72h-.01a10.8 10.8 0 0 1-5.5-1.51l-.4-.23-4.07 1.07 1.09-3.97-.26-.41a10.77 10.77 0 0 1-1.65-5.75c0-5.97 4.86-10.82 10.83-10.82 2.89 0 5.6 1.13 7.64 3.17a10.74 10.74 0 0 1 3.17 7.66c0 5.97-4.86 10.79-10.84 10.79zm5.94-8.08c-.32-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.74.16-.22.33-.85 1.06-1.04 1.28-.19.22-.38.24-.71.08-.33-.16-1.38-.51-2.63-1.62-.97-.87-1.63-1.94-1.82-2.27-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.58.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.58-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.56-.74-.57l-.63-.01c-.22 0-.58.08-.88.41-.3.33-1.15 1.13-1.15 2.75s1.18 3.19 1.34 3.41c.16.22 2.32 3.54 5.62 4.96.79.34 1.4.54 1.87.7.79.25 1.5.21 2.07.13.63-.09 1.93-.79 2.21-1.56.27-.76.27-1.42.19-1.56-.08-.14-.3-.22-.63-.38z" />
      </svg>
    </a>
  )
}
