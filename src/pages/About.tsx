import { CheckCircle2 } from "lucide-react";

const About = () => {
  const timeline = [
    { tech: "HTML", description: "Estrutura e semântica web", completed: true },
    { tech: "CSS", description: "Design e layouts responsivos", completed: true },
    { tech: "JavaScript", description: "Lógica e interatividade", completed: true },
    { tech: "React", description: "Componentes e interfaces modernas", completed: true },
    { tech: "Node.js", description: "Backend e APIs", completed: false },
    { tech: "Inteligência Artificial", description: "Machine Learning e IA", completed: false },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-8 animate-fade-in">
            <span className="text-gradient">Sobre Mim</span>
          </h1>
          
          <div className="space-y-8 animate-fade-in">
            <div className="bg-card border border-border rounded-xl p-8 glow-primary">
              <p className="text-lg leading-relaxed mb-6">
                Meu nome é <span className="text-primary font-semibold">Emygerfson Silva</span>. 
                Atualmente trabalho como metalúrgico, mas estou em migração de carreira para o 
                desenvolvimento de software. Tenho conhecimentos em HTML, CSS, JavaScript e estou 
                estudando React, Node.js e Inteligência Artificial.
              </p>
              <p className="text-lg leading-relaxed">
                Meu objetivo é me tornar um <span className="text-gradient-accent font-semibold">desenvolvedor fullstack</span>. 
                Este portfólio mostra minha jornada de aprendizado e evolução na tecnologia.
              </p>
            </div>

            <div className="mt-16">
              <h2 className="text-3xl font-bold mb-8 text-center">
                Minha Jornada de Aprendizado
              </h2>
              
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />
                
                <div className="space-y-8">
                  {timeline.map((item, index) => (
                    <div
                      key={index}
                      className="relative flex items-start gap-6 animate-slide-in-right"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center ${
                        item.completed 
                          ? "bg-gradient-to-br from-primary to-secondary glow-primary" 
                          : "bg-muted border-2 border-border"
                      }`}>
                        {item.completed && (
                          <CheckCircle2 className="h-8 w-8 text-primary-foreground" />
                        )}
                      </div>
                      
                      <div className="flex-1 bg-card border border-border rounded-xl p-6 hover:border-primary transition-all">
                        <h3 className="text-xl font-bold mb-2">{item.tech}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                        {!item.completed && (
                          <span className="inline-block mt-2 text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
                            Em progresso
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-xl p-8 border border-border">
              <blockquote className="text-center">
                <p className="text-2xl font-semibold mb-4 italic">
                  "O único modo de fazer um ótimo trabalho é amar o que você faz."
                </p>
                <footer className="text-muted-foreground">— Steve Jobs</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
