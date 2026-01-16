import { experiences } from '@/lib/portfolio-data';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="container py-24 sm:py-32 bg-muted/10">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center tracking-tight text-foreground sm:text-4xl font-headline">
          Work Experience
        </h2>
        <p className="mt-4 text-center text-muted-foreground">My professional journey so far.</p>
        <div className="mt-12">
          <ol className="relative border-l border-border">
            {experiences.map((exp, index) => (
              <li key={index} className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-6 h-6 bg-primary/20 rounded-full -left-3 ring-8 ring-background">
                  <Briefcase className="w-3 h-3 text-primary" />
                </span>
                <h3 className="flex items-center mb-1 text-lg font-semibold text-foreground">
                  {exp.role}
                </h3>
                <time className="block mb-2 text-sm font-normal leading-none text-muted-foreground">
                  {exp.company} - {exp.location} | {exp.period}
                </time>
                <ul className="space-y-2 list-disc pl-4 text-muted-foreground">
                  {exp.tasks.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
