import { personalInfo, skills, certifications } from '@/lib/portfolio-data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="container py-24 sm:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            About Me
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {personalInfo.bio}
          </p>
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-foreground font-headline">Skills</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map(skill => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Award className="text-primary" />
                Certifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                {certifications.map(cert => (
                  <li key={cert} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
