// Treść strony. Edytuj tutaj, nie w komponentach.

export const company = {
  name: 'GEOSYNT-TRADE Sp. z o.o.',
  street: 'ul. Legionowa 10/208',
  zip: '15-099',
  city: 'Białystok',
  phone: '+48 539 768 977',
  phoneHref: 'tel:+48539768977',
  email: 'biuro@geosynt-trade.pl',
  nip: '5423472938',
  krs: '0001054920',
  social: {
    linkedin: 'https://www.linkedin.com/company/geosynt-trade',
    instagram: 'https://www.instagram.com/geosynt_trade/',
    facebook: 'https://www.facebook.com/people/Geosynt-Trade/61584443726649/',
  },
};

// Dane osób na stronie kontaktu (sekcje działów).
export const contactPeople = [
  { area: 'Hydroizolacje', name: 'Jarosław Nowicki', role: 'Product manager/Kierownik produktu', phone: '+48 662 085 395', phoneHref: 'tel:+48662085395', email: 'jarek@geosynt-trade.pl' },
  { area: 'Izolacje termiczne', name: 'Jacek Gęsiarz', role: 'Product manager/Kierownik produktu', phone: '+48 503 151 646', phoneHref: 'tel:+48503151646', email: 'jacek@geosynt-trade.pl' },
  { area: 'Biuro', name: 'Sylwia Rudź', role: 'Specjalista ds. obsługi klienta', phone: '+48 539 768 977', phoneHref: 'tel:+48539768977', email: 'biuro@geosynt-trade.pl' },
  { area: 'Marketing', name: null, role: null, phone: '+48 662 176 024', phoneHref: 'tel:+48662176024', email: 'marketing@geosynt-trade.pl' },
];

export const nav = [
  { label: 'Start', to: '/#start' },
  { label: 'O firmie', to: '/#o-firmie' },
  { label: 'Oferta', to: '/#oferta' },
  { label: 'Realizacje', to: '/realizacje' },
  { label: 'Blog', to: '/blog' },
  { label: 'Kontakt', to: '/kontakt' },
];

// Realizacje: label = napis na zdjęciu, title/caption = tytuł i opis w podglądzie,
// ratio = proporcje kadru w siatce (nierówne wymiary).
// Przykładowe zdjęcia z picsum.photos (do podmiany na prawdziwe realizacje)
export const gallery = [
  { label: 'Przykład', title: 'Przykład 1', ratio: '3 / 4', image: 'https://picsum.photos/seed/geosynt-1/800/1066', caption: 'Zdjęcie przykładowe 1.' },
  { label: 'Przykład', title: 'Przykład 2', ratio: '1 / 1', image: 'https://picsum.photos/seed/geosynt-2/800/800', caption: 'Zdjęcie przykładowe 2.' },
  { label: 'Przykład', title: 'Przykład 3', ratio: '4 / 5', image: 'https://picsum.photos/seed/geosynt-3/800/1000', caption: 'Zdjęcie przykładowe 3.' },
  { label: 'Przykład', title: 'Przykład 4', ratio: '4 / 3', image: 'https://picsum.photos/seed/geosynt-4/1200/900', caption: 'Zdjęcie przykładowe 4.' },
  { label: 'Przykład', title: 'Przykład 5', ratio: '1 / 1', image: 'https://picsum.photos/seed/geosynt-5/800/800', caption: 'Zdjęcie przykładowe 5.' },
  { label: 'Przykład', title: 'Przykład 6', ratio: '3 / 4', image: 'https://picsum.photos/seed/geosynt-6/800/1066', caption: 'Zdjęcie przykładowe 6.' },
  { label: 'Przykład', title: 'Przykład 7', ratio: '4 / 5', image: 'https://picsum.photos/seed/geosynt-7/800/1000', caption: 'Zdjęcie przykładowe 7.' },
  { label: 'Przykład', title: 'Przykład 8', ratio: '1 / 1', image: 'https://picsum.photos/seed/geosynt-8/800/800', caption: 'Zdjęcie przykładowe 8.' },
];

export const posts = [
  {
    title: 'Izolacja przeciwwilgociowa posadzki hali – czy sama membrana PVC wystarczy?',
    image: '/assets/img/Obraz2.jpg',
    href: 'https://geosynt-trade.pl/izolacja-przeciwwilgociowa-posadzki-hali-czy-sama-membrana-pvc-wystarczy/',
  },
  {
    title: 'Dach płaski bez błędów – jak zrobić to dobrze?',
    image: '/assets/img/Wpis-17.png',
    href: 'https://geosynt-trade.pl/dach-plaski-bez-bledow-jak-zrobic-to-dobrze/',
  },
  {
    title: 'Membrany Sikaplan – czym są i kiedy warto je stosować na dachach płaskich',
    image: '/assets/img/Wpis-18.png',
    href: 'https://geosynt-trade.pl/membrany-sikaplan-czym-sa-i-kiedy-warto-je-stosowac-na-dachach-plaskich/',
  },
  {
    title: 'Membrana PVC czy papa podkładowa – co lepsze na dach płaski?',
    image: '/assets/img/Wpis-191.png',
    href: 'https://geosynt-trade.pl/membrana-pvc-czy-papa-podkladowa-co-lepsze-na-dach-plaski/',
  },
  {
    title: 'Membrana dachowa – jaką wybrać i na co zwrócić uwagę, żeby dach nie przeciekał',
    image: '/assets/img/Wpis-20.png',
    href: 'https://geosynt-trade.pl/membrana-dachowa-jaka-wybrac-i-na-co-zwrocic-uwage-zeby-dach-nie-przeciekal/',
  },
];

export const footerOffer = [
  { label: 'Geomembrany', to: '/produkty#geomembrany' },
  { label: 'Geowłókniny', to: '/produkty#geowlokniny' },
  { label: 'Membrany dachowe', to: '/produkty#membrany-dachowe' },
  { label: 'Izolacje termiczne', to: '/produkty#izolacje-termiczne' },
  { label: 'Wszystkie produkty', to: '/produkty' },
];

export const footerCompany = [
  { label: 'O firmie', to: '/#o-firmie' },
  { label: 'Realizacje', to: '/realizacje' },
  { label: 'Blog', to: '/blog' },
];
