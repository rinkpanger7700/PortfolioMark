import { experiences } from '@/lib/portfolio-data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="container py-24 sm:py-32 bg-muted/10">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center tracking-tight text-foreground sm:text-4xl font-headline">
          Work Experience
        </h2>
        <p className="mt-4 text-center text-muted-foreground">My professional journey so far.</p>
        <div className="mt-12 space-y-8 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-border/70 before:origin-top">
          {experiences.map((exp, index) => (
            <div key={index} className="pl-10 relative before:absolute before:left-5 before:top-2 before:h-4 before:w-4 before:rounded-full before:bg-primary before:-translate-x-1/2 before:border-4 before:border-background">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-bold">{exp.role}</CardTitle>
                  <CardDescription className="flex flex-col sm:flex-row sm:items-center sm:gap-4 pt-1">
                    <span>{exp.company} - {exp.location}</span>
                    <span className="text-xs sm:before:content-['•'] sm:before:mr-4 text-muted-foreground">{exp.period}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exp.tasks.map((task, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <Check className="h-4 w-4 mt-1 text-accent flex-shrink-0" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
