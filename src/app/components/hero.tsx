import Image from 'next/image';
import { personalInfo } from '@/lib/portfolio-data';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const socialLinks = [
  { href: personalInfo.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: personalInfo.github, icon: Github, label: 'GitHub' },
  { href: `mailto:${personalInfo.email}`, icon: Mail, label: 'Email' },
];

export default function Hero() {
  const profileImageUrl = "https://storage.googleapis.com/project-spark-341215.appspot.com/953e54f9-299f-4342-8a93-8f0a73a31c55";

  return (
    <section id="hero" className="container py-24 sm:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl font-headline">
            Hi, I'm <span className="text-primary">Mark Anthony Matuguina</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A passionate {personalInfo.title} based in {personalInfo.location}. I build modern, responsive, and user-friendly web and mobile applications.
          </p>
          <div className="mt-10 flex items-center justify-center lg:justify-start gap-x-6">
            <Button size="lg" asChild>
              <a href="#contact">
                Get in Touch
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/resume.pdf" target="_blank" download>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>
          <div className="mt-12 flex justify-center lg:justify-start gap-x-6">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <link.icon className="h-6 w-6" />
                <span className="sr-only">{link.label}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="relative w-full max-w-sm mx-auto lg:mx-0 lg:max-w-none">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl -z-10"></div>
          
            <Image
              src={profileImageUrl}
              alt="A portrait of Mark Anthony Matuguina"
              width={500}
              height={667}
              className="relative rounded-3xl"
              priority
              data-ai-hint="male portrait"
            />
        </div>
      </div>
    </section>
  );
}
