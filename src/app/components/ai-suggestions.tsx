"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { suggestProjectsFromSkills } from '@/ai/flows/suggest-projects-from-skills';
import { skills as mySkills } from '@/lib/portfolio-data';
import { Wand2, Loader2, Lightbulb } from 'lucide-react';

const formSchema = z.object({
  skills: z.string().min(10, {
    message: "Please enter some skills.",
  }),
});

export default function AiSuggestions() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skills: mySkills.slice(0, 8).join(', '),
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setSuggestions([]);
    try {
      const result = await suggestProjectsFromSkills({ skills: values.skills });
      if (result.projects) {
        setSuggestions(result.projects.split(',').map(p => p.trim()));
      }
    } catch (e) {
      setError("Sorry, I couldn't generate suggestions at this time.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-suggestions" className="container py-24 sm:py-32 bg-muted/10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center tracking-tight text-foreground sm:text-4xl font-headline">
          AI Project Idea Generator
        </h2>
        <p className="mt-4 text-center text-muted-foreground">
          Enter a list of skills to get AI-powered project suggestions to help you grow.
        </p>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Wand2 className="text-primary" />
              Suggest Projects
            </CardTitle>
             <CardDescription>Based on my skills or your own!</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="skills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Skills (comma-separated)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., React, TypeScript, Node.js" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    "Generate Ideas"
                  )}
                </Button>
              </form>
            </Form>

            {isLoading && (
              <div className="mt-8 text-center text-muted-foreground">
                <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                <p>The AI is thinking...</p>
              </div>
            )}
            
            {error && <p className="mt-8 text-destructive text-center">{error}</p>}

            {suggestions.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Here are some ideas:</h3>
                <ul className="space-y-3">
                  {suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 bg-background rounded-md border">
                      <Lightbulb className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
