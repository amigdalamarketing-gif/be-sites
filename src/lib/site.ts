// Impostazioni del sito: per un nuovo paese si duplica questo file (vedi README).
export const site = {
  lang: 'en',
  name: 'BlueEvolution',
  tagline: 'Steam Cleaners',
  // Le immagini restano sul sito originale finché non arrivano gli archivi di uploads.
  assetOrigin: 'https://blueevolution.biz',
  logoLight: 'https://blueevolution.biz/wp-content/uploads/2026/08/BE_white_logo.svg',
  logoDark: 'https://blueevolution.biz/wp-content/uploads/2026/08/BE_corporate_logo.svg',
  menu: [
    { label: 'Home', href: '/' },
    { label: 'BlueEvolution', href: '/blue-evolution/' },
    { label: 'Dealers', href: '/dealers/' },
    {
      label: 'Applications', href: '/applications/', children: [
        { label: 'Rental Car & Detailing', href: '/applications/car-cleaning-2/' },
        { label: 'Craft', href: '/applications/craft/' },
        { label: 'Food Industry', href: '/applications/food-industry/' },
        { label: 'Gym & Wellness', href: '/applications/gym-and-wellness/' },
        { label: 'Healthcare & Senior Living', href: '/applications/healthcare/' },
        { label: 'Hospitality', href: '/applications/hospitality/' },
        { label: 'House Cleaning', href: '/applications/house-cleaning/' },
        { label: 'Industry', href: '/applications/industry/' },
        { label: 'Facilities & Janitorial', href: '/applications/janitorial/' },
        { label: 'Restaurant', href: '/applications/restaurant/' },
        { label: 'School', href: '/applications/school/' },
        { label: 'Store', href: '/applications/store/' },
        { label: 'Transportation', href: '/applications/transportation/' },
        { label: 'Veterinary', href: '/applications/veterinary/' },
      ],
    },
    {
      label: 'Products', href: '/products/', children: [
        { label: 'Blue Evolution XL', href: '/products/blue-evolution-xl/' },
        { label: 'Blue Evolution S', href: '/products/blue-evolution-s/' },
        { label: 'Steam Hero', href: '/products/steam-hero/' },
        { label: 'Steam Commander', href: '/products/steam-commander/' },
        { label: 'Limatic', href: '/products/limatic/' },
      ],
    },
    { label: 'News', href: '/news/' },
  ],
  contact: { label: 'Contact us', href: '/contact-us/' },
  // Moduli: punto di arrivo del Lead Collector (da impostare).
  formEndpoint: '',
};
