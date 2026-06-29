// Global offices — geometry + flag colours only. All user-facing text
// (country, office type, description) is resolved from i18n by `id`/`typeKey`
// in GlobalOfficesSection, so every string is translated in all languages.
// flagColors = [primary, secondary] drive the background gradient.
export const offices = [
  { id: 'istanbul', city: 'Istanbul',  lat: 41.0082,  lng: 28.9784, typeKey: 'headOffice',      flagColors: ['#E30A17', '#FFFFFF'] },
  { id: 'london',   city: 'London',    lat: 51.5072,  lng: -0.1276, typeKey: 'partnerOffice',   flagColors: ['#012169', '#C8102E'] },
  { id: 'newYork',  city: 'New York',  lat: 40.7128,  lng: -74.006, typeKey: 'businessNetwork', flagColors: ['#3C3B6E', '#B22234'] },
  { id: 'berlin',   city: 'Berlin',    lat: 52.52,    lng: 13.405,  typeKey: 'creativeNetwork', flagColors: ['#111111', '#DD0000'] },
  { id: 'paris',    city: 'Paris',     lat: 48.8566,  lng: 2.3522,  typeKey: 'partnerOffice',   flagColors: ['#0055A4', '#EF4135'] },
  { id: 'saoPaulo', city: 'São Paulo', lat: -23.5505, lng: -46.6333, typeKey: 'musicNetwork',   flagColors: ['#009739', '#FFDF00'] },
  { id: 'tokyo',    city: 'Tokyo',     lat: 35.6762,  lng: 139.6503, typeKey: 'businessNetwork', flagColors: ['#BC002D', '#FFFFFF'] },
  { id: 'dubai',    city: 'Dubai',     lat: 25.2048,  lng: 55.2708, typeKey: 'regionalHub',     flagColors: ['#00843D', '#CE1126'] },
  { id: 'mumbai',   city: 'Mumbai',    lat: 19.076,   lng: 72.8777, typeKey: 'creativeNetwork', flagColors: ['#FF9933', '#138808'] },
]
