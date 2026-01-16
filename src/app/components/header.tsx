"use client";

import { Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const scrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <a href="#" className="flex items-center gap-2" onClick={(e) => { e.preventDefault(); scrollTo('body'); }}>
          <Code2 className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline">Mark Matuguina</span>
        </a>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {navLinks.map(link => (
            <Button variant="link" asChild key={link.href} className="text-muted-foreground hover:text-primary hover:no-underline">
              <a href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}>
                {link.label}
              </a>
            </Button>
          ))}
        </nav>
        <Button className="hidden md:flex" asChild>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}>
            Get in Touch
          </a>
        </Button>
      </div>
    </header>
  );
}
