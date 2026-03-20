import { MemoryProvider } from './context/MemoryContext';
import Cursor from './components/Cursor';
import ProgressBar from './components/ProgressBar';
import TopNav from './components/TopNav';
import Hero from './components/Hero';
import Letter from './components/Letter';
import Gallery from './components/Gallery';
import Reasons from './components/Reasons';
import Timeline from './components/Timeline';
import Lightbox from './components/Lightbox';
import Footer from './components/Footer';

export default function App() {
  return (
    <MemoryProvider>
      <Cursor />
      <ProgressBar />
      <TopNav />
      <Hero />
      <Letter />
      <Gallery />
      <Reasons />
      <Timeline />
      <Footer />
      <Lightbox />
    </MemoryProvider>
  );
}
