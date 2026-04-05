import Hero from '../components/Hero';
import Manifest from '../components/Manifest';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex flex-col overflow-hidden">
      <Hero />
      <Manifest />
      <Newsletter />
      <Footer />
    </main>
  );
}
