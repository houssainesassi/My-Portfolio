import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'AI Phi Six 3.0',
      description: 'An advanced AI-powered web application featuring intelligent tools and automation capabilities. Built with cutting-edge technologies to deliver seamless AI interactions and enhanced productivity solutions.',
      url: 'https://ai-phi-six-30.vercel.app/',
      tags: ['Next.js', 'AI', 'TypeScript', 'React'],
    },
    {
      title: 'GSCFI',
      description: 'A comprehensive web application designed for streamlined management and organizational workflows. Features robust data handling, intuitive interfaces, and scalable architecture for enterprise-level operations.',
      url: 'https://gscfi.vercel.app/',
      tags: ['Next.js', 'React', 'Management', 'TypeScript'],
    },
    {
      title: 'Philosophy Game Dev',
      description: 'An innovative philosophy-themed interactive experience that combines gaming elements with philosophical concepts. Engaging narrative design with thought-provoking gameplay mechanics.',
      url: 'https://philosophy-game-dev.vercel.app/',
      tags: ['Next.js', 'Game Development', 'React', 'Interactive'],
    },
    {
      title: 'Project Room Meeting',
      description: 'A sophisticated meeting and room management platform designed for collaborative workspaces. Features real-time scheduling, resource allocation, and seamless team coordination capabilities.',
      url: 'https://project-room-meeting.vercel.app/auth/login',
      tags: ['Next.js', 'React', 'Collaboration', 'Real-time'],
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card
                key={project.title}
                className="flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    asChild
                    className="w-full group"
                  >
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                      <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
