import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const AprenderProgramacao = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Link to="/blog">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar ao Blog
            </Button>
          </Link>

          <article className="prose prose-invert max-w-none">
            <div className="text-6xl mb-6">💻</div>
            
            <h1 className="text-4xl font-bold mb-4">
              Como Aprender Programação do Zero e Manter a Motivação
            </h1>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                10 de Janeiro, 2025
              </span>
              <span>6 min de leitura</span>
            </div>

            <div className="space-y-6 text-foreground/90 leading-relaxed">
              <p className="text-lg">
                Começar a aprender programação pode parecer desafiador, mas com a abordagem certa 
                e estratégias comprovadas, qualquer pessoa pode desenvolver essas habilidades valiosas.
              </p>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">O Primeiro Passo: Definir Objetivos Claros</h2>
              <p>
                Antes de mergulhar no código, pergunte-se: por que quero aprender programação? 
                Quer construir websites? Desenvolver aplicativos móveis? Trabalhar com dados? 
                Ter um objetivo claro ajuda a manter o foco e escolher o caminho de aprendizado mais adequado.
              </p>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Criando uma Rotina de Estudos Eficaz</h2>
              <p>
                Consistência é mais importante que intensidade. É melhor estudar 30 minutos por dia 
                do que 5 horas uma vez por semana. Algumas dicas para criar uma rotina sustentável:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Reserve um horário fixo diariamente para estudar</li>
                <li>Comece com sessões curtas e aumente gradualmente</li>
                <li>Elimine distrações durante o período de estudo</li>
                <li>Use a técnica Pomodoro (25 min estudo + 5 min pausa)</li>
                <li>Revise o que aprendeu no dia anterior antes de continuar</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Plataformas e Recursos Gratuitos</h2>
              <p>
                Existem recursos excelentes e gratuitos para aprender programação:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>freeCodeCamp:</strong> Currículo completo com certificações gratuitas</li>
                <li><strong>Codecademy:</strong> Cursos interativos para diversas linguagens</li>
                <li><strong>MDN Web Docs:</strong> Documentação completa para desenvolvimento web</li>
                <li><strong>YouTube:</strong> Canais educacionais com tutoriais detalhados</li>
                <li><strong>GitHub:</strong> Explore código de projetos reais e aprenda com exemplos</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">A Importância de Projetos Reais</h2>
              <p>
                Teoria é importante, mas a verdadeira aprendizagem acontece quando você constrói algo real. 
                Mesmo projetos simples são valiosos:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Uma calculadora simples</li>
                <li>Um aplicativo de lista de tarefas</li>
                <li>Um gerador de senhas aleatórias</li>
                <li>Um portfólio pessoal (como este!)</li>
                <li>Um jogo básico de adivinhação</li>
              </ul>
              <p>
                Cada projeto, por menor que seja, ensina conceitos valiosos e aumenta sua confiança.
              </p>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Mantendo a Motivação</h2>
              <p>
                A jornada de aprendizado tem altos e baixos. Para manter a motivação:
              </p>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li><strong>Celebre pequenas vitórias:</strong> Cada conceito dominado é uma conquista</li>
                <li><strong>Participe de comunidades:</strong> Discord, Reddit, fóruns de programação</li>
                <li><strong>Não compare seu progresso:</strong> Cada um tem seu próprio ritmo</li>
                <li><strong>Faça pausas:</strong> Descanso é parte essencial do aprendizado</li>
                <li><strong>Documente sua jornada:</strong> Blog, redes sociais, diário de estudos</li>
              </ol>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Lidando com a Síndrome do Impostor</h2>
              <p>
                É normal sentir que não sabe o suficiente. Até desenvolvedores experientes continuam 
                aprendendo constantemente. Lembre-se:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Todos começaram do zero</li>
                <li>Erros são oportunidades de aprendizado</li>
                <li>Não saber algo não significa que você não é capaz</li>
                <li>A programação é uma jornada de aprendizado contínuo</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Conclusão</h2>
              <p>
                Aprender programação do zero é desafiador, mas totalmente possível. Com objetivos claros, 
                rotina consistente, projetos práticos e a mentalidade certa, você pode desenvolver 
                habilidades que abrirão portas para uma carreira gratificante em tecnologia.
              </p>
              <p>
                O segredo não é ser perfeito desde o início, mas sim começar e persistir. 
                Cada linha de código que você escreve é um passo em direção ao seu objetivo.
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default AprenderProgramacao;
