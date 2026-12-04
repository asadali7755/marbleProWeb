import type { Metadata } from 'next';
import Nav from '@/components/marble/Nav';
import Footer from '@/components/marble/Footer';
import Fab from '@/components/marble/Fab';
import HomeClient from '@/components/sections/home/HomeClient';

export const metadata: Metadata = {
  title: 'Marble Floor Polishing & Restoration in Dubai | MarblePro',
  description: 'Marble, granite and terrazzo floor polishing and restoration at your home or office in Dubai and the UAE. Free inspection and quote. Reply within 30 minutes.',
  keywords: 'marble polishing, marble polishing dubai, marble floor restoration, marble crystallization, marble polishing company dubai',
  alternates: {
    canonical: 'https://www.marblepro.ae',
  },
  openGraph: {
    title: 'Marble Floor Polishing & Restoration in Dubai | MarblePro',
    description: 'Marble, granite and terrazzo floor polishing and restoration at your home or office in Dubai and the UAE. Free inspection and quote. Reply within 30 minutes.',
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
