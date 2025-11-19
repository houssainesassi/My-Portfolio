import { Card } from '@/components/ui/card';
import {
  Code2,
  Database,
  Layout,
  Server,
  BarChart3,
  Cloud,
  FileCode,
  Globe2,
} from 'lucide-react';
export function About() {
  const skills = [
    { name: 'JavaScript', icon: Code2 },
    { name: 'TypeScript', icon: Code2 },
    { name: 'React', icon: Layout },
    { name: 'Next.js', icon: Layout },
    { name: 'Node.js', icon: Server },
    { name: 'Database Design', icon: Database },
    { name: 'Oracle Apex', icon: Database },   // still database-centric
    { name: 'Power BI', icon: BarChart3 },     // charts / BI
    { name: 'Supabase', icon: Cloud },         // BaaS / cloud backend
    { name: 'MongoDB', icon: Database },       // database
    { name: 'SQL', icon: FileCode },           // query / code file
    { name: 'Web Scrapping', icon: Globe2 }, 



  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About Me
          </h2>

          <div className="space-y-8">
            <Card className="p-6 md:p-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a passionate web developer with a strong focus on creating
                intuitive and performant web applications. With expertise spanning
                frontend and backend technologies, I specialize in building full-stack
                solutions that solve real-world problems. My approach combines clean code
                practices with user-centered design principles to deliver exceptional
                digital experiences.
              </p>
            </Card>

            <div>
              <h3 className="text-2xl font-semibold mb-6 text-center">
                Skills & Technologies
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <Card
                      key={skill.name}
                      className="p-4 flex items-center gap-3 hover:shadow-lg transition-shadow"
                    >
                      <Icon className="h-5 w-5 text-primary" />
                      <span className="font-medium">{skill.name}</span>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
