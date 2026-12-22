export const navigation = [
  { label: 'Home', to: '/' }, { label: 'About', to: '/about' },
  { label: 'Vision', to: '/vision' }, { label: 'Bahati', to: '/bahati' },
  { label: 'Accountability', to: '/accountability' }, { label: 'News', to: '/news' },
  { label: 'Gallery', to: '/gallery' }, { label: 'Contact', to: '/contact' },
] as const;
export const socials = { instagram: 'https://www.instagram.com/its.hon.kelvin_migongo/', facebook: 'https://www.facebook.com/migongo' };
export function pageHead(title: string, description: string, path: string) {
  const fullTitle = `${title} | Hon. Kelvin Migongo — Bahati 2027`;
  return { meta: [{ title: fullTitle }, { name: 'description', content: description }, { property: 'og:title', content: fullTitle }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: path }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'canonical', href: path }] };
}
