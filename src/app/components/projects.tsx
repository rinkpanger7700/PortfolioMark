"use client";

import { useState } from 'react';
import Image from 'next/image';
import { projects } from '@/lib/portfolio-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { ExternalLink, Check } from 'lucide-react';

type Project = typeof projects[0];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getImageUrl = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';
  };
  
  const getImageHint = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id)?.imageHint || '';
  };

  return (
    <section id="projects" className="container py-24 sm:py-32">
      <h2 className="text-3xl font-bold text-center tracking-tight text-foreground sm:text-4xl font-headline">
        My Projects
      </h2>
      <p className="mt-4 text-center text-muted-foreground">A selection of my work.</p>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map(project => (
          <Card key={project.id} className="flex flex-col overflow-hidden hover:shadow-lg hover:shadow-primary/10 transition-shadow duration-300">
            <div className="aspect-video relative overflow-hidden">
              <Image
                src={getImageUrl(project.imageUrlId)}
                alt={project.title}
                fill
                className="object-cover"
                data-ai-hint={getImageHint(project.imageUrlId)}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground line-clamp-3">{project.description}</p>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
               <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <Badge key={tech} variant="secondary">{tech}</Badge>
                ))}
              </div>
              <Button onClick={() => setSelectedProject(project)} variant="outline">View Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(isOpen) => !isOpen && setSelectedProject(null)}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold font-headline">{selectedProject?.title}</DialogTitle>
            <DialogDescription>{selectedProject?.description}</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <h3 className="font-bold mb-2">Key Features & Contributions:</h3>
            <ul className="space-y-2">
              {selectedProject?.details.map((detail, i) => (
                <li key={i} className="flex items-start gap-2 text-muted-foreground">
                  <Check className="h-4 w-4 mt-1 text-accent flex-shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <h3 className="font-bold mt-4 mb-2">Technologies Used:</h3>
            <div className="flex flex-wrap gap-2">
              {selectedProject?.technologies.map(tech => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
              ))}
            </div>
          </div>
          <DialogFooter>
            {selectedProject?.link && (
              <Button asChild>
                <a href={selectedProject.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Live Project
                </a>
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
