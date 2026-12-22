import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, Conversation } from '@/components/campaign/site';
import { pageHead } from '@/lib/campaign';
export const Route = createFileRoute('/gallery')({ head: () => pageHead('Campaign Gallery', 'Photographs and campaign artwork of Hon. Kelvin Migongo, DCP aspirant for Bahati 2027.', '/gallery'), component: Gallery });
const photos = [
 { src: 'kelvin-portrait', alt: 'Hon. Kelvin Migongo in a blue waistcoat and tie', w: 460, h: 700 },
 { src: 'vote-poster', alt: 'Campaign poster: Kelvin Migongo, MP Bahati 2027', w: 414, h: 414 },
 { src: 'kelvin-rally', alt: 'Kelvin Migongo speaking into a microphone at a campaign event', w: 480, h: 584 },
 { src: 'education-poster', alt: 'Campaign poster: Free education is possible', w: 414, h: 414 },
 { src: 'kelvin-handshake', alt: 'Kelvin Migongo shaking hands outdoors', w: 400, h: 486 },
];
function Gallery() { return <><PageIntro label="IN PICTURES" title="The story," accent="in real moments.">A home for approved portraits and authentic campaign photography. Only real, supplied content belongs here.</PageIntro><section className="section wrap"><div className="gallery-grid">{photos.map(photo => <img key={photo.src} src={`/images/${photo.src}.jpg`} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" />)}</div></section><Conversation /></>; }
