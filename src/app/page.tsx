import Header from '@/app/components/header';
import Hero from '@/app/components/hero';
import About from '@/app/components/about';
import Experience from '@/app/components/experience';
import Projects from '@/app/components/projects';
import AiSuggestions from '@/app/components/ai-suggestions';
import Contact from '@/app/components/contact';
import Footer from '@/app/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-background text-foreground relative">
      <div className="absolute inset-0 h-[50rem] w-full bg-gradient-radial -z-10" />
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <AiSuggestions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
