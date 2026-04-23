export interface Salon {
  id: string
  name: string
  emoji: string
  area: string
  rating: number
  reviews: number
  price: string
  tags: string[]
  sponsored?: boolean
  about: string
}

export interface Stylist {
  id: string
  name: string
  salon: string
  emoji: string
  rating: number
  years: number
  specialty: string
}

export interface Post {
  id: string
  author: string
  initials: string
  time: string
  title: string
  preview: string
  upvotes: number
  replies: number
  tag: string
}

export interface Booking {
  id: string
  salon: string
  stylist: string
  service: string
  date: string
  time: string
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled'
  price: string
  emoji: string
}

export interface Chat {
  id: string
  salon: string
  emoji: string
  last: string
  unread: number
  time: string
}

export const salons: Salon[] = [
  {
    id: 's1',
    name: 'Atelier Strand',
    emoji: '✂️',
    area: 'Östermalm',
    rating: 4.9,
    reviews: 284,
    price: '650 kr',
    tags: ['Balayage', 'Färgning', 'Dam'],
    sponsored: true,
    about: 'En lugn oas mitt i Östermalm. Specialister på balayage och naturliga toningar sedan 2012.',
  },
  {
    id: 's2',
    name: 'Nordic Blade',
    emoji: '💈',
    area: 'Södermalm',
    rating: 4.8,
    reviews: 512,
    price: '450 kr',
    tags: ['Herrklipp', 'Skägg', 'Fade'],
    sponsored: false,
    about: 'Klassisk barberare med skandinavisk touch. Heta handdukar, rakkniv och perfekt fade.',
  },
  {
    id: 's3',
    name: 'Curl & Co.',
    emoji: '🌀',
    area: 'Vasastan',
    rating: 4.9,
    reviews: 198,
    price: '720 kr',
    tags: ['Lockigt hår', 'Curly method', 'Dam'],
    sponsored: false,
    about: 'Stockholms hem för lockigt hår. Certifierade i Curly Method.',
  },
  {
    id: 's4',
    name: 'Studio Noir',
    emoji: '🖤',
    area: 'Kungsholmen',
    rating: 4.7,
    reviews: 142,
    price: '550 kr',
    tags: ['Kreativ färg', 'Klippning'],
    sponsored: false,
    about: 'För dig som vill sticka ut. Kreativ färg och skarpa bob-klippningar.',
  },
  {
    id: 's5',
    name: 'Skärgård Hair',
    emoji: '✨',
    area: 'Lidingö',
    rating: 4.6,
    reviews: 89,
    price: '500 kr',
    tags: ['Familj', 'Klippning'],
    sponsored: false,
    about: 'Hela familjens salong på Lidingö.',
  },
  {
    id: 's6',
    name: 'Gamla Stan Barber',
    emoji: '💇',
    area: 'Gamla Stan',
    rating: 4.8,
    reviews: 356,
    price: '420 kr',
    tags: ['Herrklipp', 'Fade'],
    sponsored: true,
    about: 'Traditionell barberare i hjärtat av Gamla Stan.',
  },
]

export const stylists: Stylist[] = [
  { id: 'st1', name: 'Sofia Lindgren', salon: 'Atelier Strand',  emoji: '👩', rating: 4.9, years: 8,  specialty: 'Balayage' },
  { id: 'st2', name: 'Markus Berg',    salon: 'Nordic Blade',    emoji: '👨', rating: 4.9, years: 12, specialty: 'Skägg & Fade' },
  { id: 'st3', name: 'Anna Holmström', salon: 'Atelier Strand',  emoji: '👩', rating: 4.8, years: 6,  specialty: 'Färgning' },
  { id: 'st4', name: 'Nora Bergman',   salon: 'Curl & Co.',      emoji: '🦰', rating: 4.9, years: 10, specialty: 'Curly method' },
  { id: 'st5', name: 'Erik Nilsson',   salon: 'Studio Noir',     emoji: '👨', rating: 4.7, years: 5,  specialty: 'Kreativ färg' },
]

export const posts: Post[] = [
  {
    id: 'p1',
    author: 'Maja L.',
    initials: 'ML',
    time: '2 tim',
    title: 'Bästa salongen för balayage i Östermalm?',
    preview: 'Jag har letat i veckor. Har någon gått till Atelier Strand? Hörde att Sofia är grym men vill höra fler erfarenheter innan jag bokar…',
    upvotes: 24,
    replies: 12,
    tag: 'Fråga',
  },
  {
    id: 'p2',
    author: 'Markus B.',
    initials: 'MB',
    time: '5 tim',
    title: 'Så håller du färgen längre — 5 tips från en frisör',
    preview: 'Efter 12 år bakom stolen har jag sett alla misstag. Här är mina fem bästa tips för att din färg ska hålla i månader.',
    upvotes: 186,
    replies: 34,
    tag: 'Guide',
  },
  {
    id: 'p3',
    author: 'Nora B.',
    initials: 'NB',
    time: '1 d',
    title: 'Lockigt hår — varför vanlig schampo förstör dina lockar',
    preview: 'Sulfater torkar ut hårbotten och gör lockar fluffiga. Här förklarar jag varför och vad du ska använda istället.',
    upvotes: 412,
    replies: 78,
    tag: 'Lockigt',
  },
  {
    id: 'p4',
    author: 'Elin J.',
    initials: 'EJ',
    time: '2 d',
    title: 'Första gången jag bokade via Klipp. — recension',
    preview: 'Har precis varit hos Studio Noir och måste säga att hela flödet från bokning till betalning var smidigare än väntat.',
    upvotes: 67,
    replies: 18,
    tag: 'Recension',
  },
]

export const bookings: Booking[] = [
  {
    id: 'b1',
    salon: 'Atelier Strand',
    stylist: 'Sofia Lindgren',
    service: 'Balayage',
    date: '2025-07-15',
    time: '13:00–16:00',
    status: 'confirmed',
    price: '1 850 kr',
    emoji: '✂️',
  },
  {
    id: 'b2',
    salon: 'Nordic Blade',
    stylist: 'Markus Berg',
    service: 'Herrklipp + skägg',
    date: '2025-06-28',
    time: '10:30–11:30',
    status: 'pending',
    price: '650 kr',
    emoji: '💈',
  },
  {
    id: 'b3',
    salon: 'Curl & Co.',
    stylist: 'Nora Bergman',
    service: 'Curly method konsultation',
    date: '2025-05-10',
    time: '09:00–10:00',
    status: 'completed',
    price: '720 kr',
    emoji: '🌀',
  },
  {
    id: 'b4',
    salon: 'Studio Noir',
    stylist: 'Erik Nilsson',
    service: 'Kreativ färg',
    date: '2025-04-22',
    time: '14:00–17:00',
    status: 'cancelled',
    price: '2 100 kr',
    emoji: '🖤',
  },
]

export const chats: Chat[] = [
  {
    id: 'c1',
    salon: 'Atelier Strand',
    emoji: '✂️',
    last: 'Vi ses på onsdag! 🎉',
    unread: 1,
    time: 'I dag, 14:32',
  },
  {
    id: 'c2',
    salon: 'Nordic Blade',
    emoji: '💈',
    last: 'Bekräftad tid: 28/6 kl 10:30',
    unread: 0,
    time: 'I går',
  },
  {
    id: 'c3',
    salon: 'Curl & Co.',
    emoji: '🌀',
    last: 'Glöm inte att inte tvätta håret dagen innan.',
    unread: 0,
    time: 'Mån',
  },
]
