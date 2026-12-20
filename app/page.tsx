import type { Metadata } from 'next';
import Nav from '@/components/marble/Nav';
import Footer from '@/components/marble/Footer';
import Fab from '@/components/marble/Fab';
import HomeClient from '@/components/sections/home/HomeClient';

export const metadata: Metadata = {
  title: 'Marble Floor Polishing & Restoration in Dubai | MarblePro',
  description: 'Marble floor polishing in Dubai from AED 70/m², plus granite and terrazzo. Free site visit, fixed quote, 1-month written guarantee. Reply in 30 min.',
  keywords: 'marble polishing, marble polishing dubai, marble floor restoration, marble crystallization, marble polishing company dubai',
  alternates: {
    canonical: 'https://www.marblepro.ae',
  },
  openGraph: {
    title: 'Marble Floor Polishing & Restoration in Dubai | MarblePro',
    description: 'Marble floor polishing in Dubai from AED 70/m², plus granite and terrazzo. Free site visit, fixed quote, 1-month written guarantee. Reply in 30 min.',
    url: 'https://www.marblepro.ae',
    images: [{ url: '/raw/twittercard.jpg', width: 1200, height: 630, alt: 'MarblePro marble polishing in Dubai, UAE' }],
  },
};

export default function HomePage() {
  return (
    <>
      <Nav active="home" />
      <main>
        <HomeClient />
      </main>
      <Footer />
      <Fab />
    </>
  );
}
