const WHATSAPP_DIGITS = '555599572035'
const WHATSAPP_MESSAGE = 'Olá! Gostaria de mais informações sobre a reprogramação da ECU.'

export const BUSINESS = {
  name: 'TPC Performance',
  legalName: 'Thomas PowerChip',
  phone: '(55) 99957-2035',
  phoneTel: 'tel:+5555999572035',
  whatsappUrl: `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  email: 'contato@tpcperformance.com.br',
  emailHref: 'mailto:contato@tpcperformance.com.br',
  instagramUrl: 'https://www.instagram.com/thomaspowerchip/',
  instagramHandle: '@thomaspowerchip',
  tiktokUrl: 'https://www.tiktok.com/@thomaspowerchip',
  youtubeUrl: 'https://www.youtube.com/@thomaspowerchip8421',
  facebookUrl: 'https://www.facebook.com/tpowerchip',
  address: {
    street: 'R. Hermann Meyer, 34',
    neighborhood: 'Centro',
    city: 'Panambi',
    state: 'RS',
    cep: '98280-000',
    full: 'R. Hermann Meyer, 34 — Centro, Panambi – RS, 98280-000',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Thomas+PowerChip+Panambi+RS',
} as const
