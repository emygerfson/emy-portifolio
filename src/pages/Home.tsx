import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Cpu, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import profileImage from "@/assets/profile.png";

const Home = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Desenvolvedor Fullstack em construção...";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen pt-16">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />
        
        <div className="container mx-auto px-4 py-20 relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-6 animate-fade-in">
              <div className="inline-block">
                <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
                  👋 Bem-vindo ao meu portfólio
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="text-gradient">Emygerfson Silva</span>
              </h1>
              
              <div className="h-12">
                <p className="text-xl md:text-2xl text-muted-foreground font-mono">
                  {displayText}
                  <span className="animate-pulse">|</span>
                </p>
              </div>
              
              <p className="text-lg text-muted-foreground max-w-2xl">
                Da metalurgia ao código. Transformando metais em experiências digitais.
                Atualmente desenvolvendo minhas habilidades em <span className="text-primary font-semibold">React</span>,{" "}
                <span className="text-secondary font-semibold">Node.js</span> e{" "}
                <span className="text-accent font-semibold">Inteligência Artificial</span>.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/projetos">
                  <Button size="lg" className="group glow-primary">
                    Conheça meus projetos
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/contato">
                  <Button size="lg" variant="outline">
                    Entre em contato
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="flex-1 relative animate-fade-in">
              <div className="relative w-full max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-3xl opacity-30 animate-glow-pulse" />
                <div className="relative">
                  <img 
                    src={profileImage} 
                    alt="Emygerfson Silva - Desenvolvedor Fullstack"
                    className="w-full h-auto rounded-2xl border-4 border-primary/50 shadow-2xl glow-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Transição de Carreira",
              description: "Da metalurgia para a tecnologia, trazendo dedicação e disciplina para o desenvolvimento de software.",
              icon: "🎯",
            },
            {
              title: "Aprendizado Contínuo",
              description: "Comprometido com o aprendizado constante de novas tecnologias e melhores práticas de desenvolvimento.",
              icon: "📚",
            },
            {
              title: "Projetos Reais",
              description: "Desenvolvendo projetos práticos que demonstram minhas habilidades e evolução como desenvolvedor.",
              icon: "🚀",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-all duration-300 hover:glow-primary animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
