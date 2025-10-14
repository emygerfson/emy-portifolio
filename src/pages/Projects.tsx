import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Dashboard Analytics",
      description: "Interface interativa para visualização de dados com gráficos dinâmicos e métricas em tempo real.",
      image: "🎨",
      tags: ["React", "TypeScript", "Charts"],
      github: "#",
      demo: "#",
    },
    {
      title: "API REST Completa",
      description: "Backend robusto com autenticação JWT, validação de dados e integração com banco de dados.",
      image: "⚙️",
      tags: ["Node.js", "Express", "MongoDB"],
      github: "#",
      demo: "#",
    },
    {
      title: "Chat com IA",
      description: "Aplicação de chat integrada com modelos de linguagem para conversação inteligente.",
      image: "🤖",
      tags: ["React", "OpenAI", "WebSocket"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold mb-4 animate-fade-in">
          <span className="text-gradient">Meus Projetos</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-12 animate-fade-in">
          Explore alguns dos projetos que desenvolvi durante minha jornada
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="group hover:border-primary transition-all duration-300 hover:glow-primary overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  {project.image}
                </div>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => window.open(project.github, "_blank")}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Código
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1"
                    onClick={() => window.open(project.demo, "_blank")}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
