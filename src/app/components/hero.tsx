import { personalInfo } from '@/lib/portfolio-data';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const socialLinks = [
  { href: personalInfo.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: personalInfo.github, icon: Github, label: 'GitHub' },
  { href: `mailto:${personalInfo.email}`, icon: Mail, label: 'Email' },
];

export default function Hero() {
  return (
    <section id="hero" className="container py-24 sm:py-32">
      <div className="grid grid-cols-1 gap-12 items-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl font-headline">
            Hi, I'm <span className="text-primary">Mark Anthony Matuguina</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl mx-auto">
            A passionate {personalInfo.title} based in {personalInfo.location}. I build modern, responsive, and user-friendly web and mobile applications.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" asChild>
              <a href="#contact">
                Get in Touch
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://drive.google.com/file/d/1-Nft-CKn2diEbO9x4nk9hN3lmxRgeu1G/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>
          <div className="mt-12 flex justify-center gap-x-6">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <link.icon className="h-6 w-6" />
                <span className="sr-only">{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
