"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { personalInfo } from '@/lib/portfolio-data';
import { Github, Linkedin, Mail, Phone, MapPin, Send } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values); // In a real app, you'd send this to a server
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="container py-24 sm:py-32">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center tracking-tight text-foreground sm:text-4xl font-headline">
          Get In Touch
        </h2>
        <p className="mt-4 text-center text-muted-foreground">
          Have a project in mind or just want to say hi? Feel free to reach out.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="your.email@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Your message..." {...field} rows={5} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit">
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </Form>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-headline">Contact Information</h3>
            <div className="space-y-4 text-muted-foreground">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 group">
                <Mail className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-primary transition-colors">{personalInfo.email}</span>
              </a>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 group">
                <Phone className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-primary transition-colors">{personalInfo.phone}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
            <h3 className="text-xl font-bold pt-6 font-headline">Follow Me</h3>
            <div className="flex gap-4">
              <Button variant="outline" size="icon" asChild>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
