import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const Blog = () => {
  const articles = [
    {
      id: "ia-futuro-desenvolvedor",
      title: "O Futuro da Inteligência Artificial e o Papel do Desenvolvedor",
      excerpt: "Explorando como a IA está transformando o desenvolvimento de software e o que isso significa para os profissionais da área.",
      date: "2025-01-15",
      readTime: "8 min",
      image: "🧠",
    },
    {
      id: "aprender-programacao-zero",
      title: "Como Aprender Programação do Zero e Manter a Motivação",
      excerpt: "Dicas práticas e estratégias comprovadas para iniciar sua jornada na programação e continuar evoluindo.",
      date: "2025-01-10",
      readTime: "6 min",
      image: "💻",
    },
    {
      id: "caminho-fullstack",
      title: "O Caminho do Desenvolvedor Fullstack: Do Front ao Back-end",
      excerpt: "Um guia completo sobre as tecnologias e habilidades necessárias para se tornar um desenvolvedor fullstack.",
      date: "2025-01-05",
      readTime: "10 min",
      image: "⚙️",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold mb-4 animate-fade-in">
          <span className="text-gradient">Blog</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-12 animate-fade-in">
          Compartilhando conhecimento e experiências sobre tecnologia
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <Card 
              key={article.id}
              className="group hover:border-primary transition-all duration-300 hover:glow-primary overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  {article.image}
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(article.date).toLocaleDateString("pt-BR")}
                  </span>
                  <span>{article.readTime} de leitura</span>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {article.title}
                </CardTitle>
                <CardDescription>{article.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link to={`/blog/${article.id}`}>
                  <Button variant="ghost" className="w-full group/btn">
                    Ler mais
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
