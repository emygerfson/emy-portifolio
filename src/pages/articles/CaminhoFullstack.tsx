import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const CaminhoFullstack = () => {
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
            <div className="text-6xl mb-6">⚙️</div>
            
            <h1 className="text-4xl font-bold mb-4">
              O Caminho do Desenvolvedor Fullstack: Do Front ao Back-end
            </h1>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                5 de Janeiro, 2025
              </span>
              <span>10 min de leitura</span>
            </div>

            <div className="space-y-6 text-foreground/90 leading-relaxed">
              <p className="text-lg">
                Ser um desenvolvedor fullstack significa ter a capacidade de trabalhar tanto no front-end 
                quanto no back-end de aplicações. É uma jornada desafiadora, mas extremamente gratificante 
                e valorizada no mercado de trabalho.
              </p>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">O Que é um Desenvolvedor Fullstack?</h2>
              <p>
                Um desenvolvedor fullstack é um profissional versátil que compreende e trabalha com todas 
                as camadas de uma aplicação web:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Front-end:</strong> A interface que os usuários veem e interagem</li>
                <li><strong>Back-end:</strong> A lógica do servidor, banco de dados e APIs</li>
                <li><strong>DevOps:</strong> Deployment, monitoramento e manutenção</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Front-end: A Camada Visual</h2>
              <p>
                O front-end é onde a mágica acontece visualmente. As principais tecnologias incluem:
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">HTML & CSS</h3>
              <p>
                A base de qualquer aplicação web. HTML estrutura o conteúdo, enquanto CSS cuida da 
                apresentação visual. Dominar conceitos como flexbox, grid e responsividade é essencial.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">JavaScript Moderno</h3>
              <p>
                JavaScript traz interatividade às páginas. É importante entender:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>ES6+ features (arrow functions, destructuring, async/await)</li>
                <li>DOM manipulation</li>
                <li>Event handling</li>
                <li>Fetch API e requisições HTTP</li>
              </ul>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">React (ou outro framework)</h3>
              <p>
                Frameworks modernos como React, Vue ou Angular facilitam a criação de interfaces 
                complexas e dinâmicas. React é especialmente popular por seu:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Sistema de componentes reutilizáveis</li>
                <li>Virtual DOM para performance otimizada</li>
                <li>Ecossistema rico de bibliotecas</li>
                <li>Hooks para gerenciamento de estado</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Back-end: O Cérebro da Aplicação</h2>
              <p>
                O back-end é responsável pela lógica de negócio, segurança e gestão de dados:
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Node.js & Express</h3>
              <p>
                Node.js permite usar JavaScript no servidor, enquanto Express facilita a criação de APIs:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Criação de rotas e endpoints</li>
                <li>Middlewares para autenticação e validação</li>
                <li>Integração com bancos de dados</li>
                <li>Manipulação de requisições e respostas</li>
              </ul>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Bancos de Dados</h3>
              <p>
                Entender tanto bancos SQL (PostgreSQL, MySQL) quanto NoSQL (MongoDB) é valioso:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>SQL:</strong> Estruturado, relacional, ideal para dados consistentes</li>
                <li><strong>NoSQL:</strong> Flexível, escalável, ótimo para dados não estruturados</li>
              </ul>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">APIs RESTful</h3>
              <p>
                Criar APIs bem estruturadas é fundamental. Princípios importantes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Usar métodos HTTP corretamente (GET, POST, PUT, DELETE)</li>
                <li>Estruturar endpoints de forma lógica</li>
                <li>Implementar autenticação (JWT, OAuth)</li>
                <li>Documentar com Swagger ou similar</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Habilidades Complementares</h2>
              <p>
                Além de front e back-end, desenvolvedores fullstack se beneficiam de:
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Controle de Versão</h3>
              <p>
                Git é essencial. Aprender a trabalhar com branches, pull requests e resolver conflitos 
                é fundamental para trabalho em equipe.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">DevOps Básico</h3>
              <p>
                Entender deployment e CI/CD facilita colocar aplicações em produção:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Docker para containerização</li>
                <li>Plataformas como Vercel, Netlify, Heroku</li>
                <li>Monitoramento e logging</li>
              </ul>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Testes</h3>
              <p>
                Escrever testes garante qualidade e facilita manutenção:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Testes unitários com Jest</li>
                <li>Testes de integração</li>
                <li>Testes end-to-end com Cypress</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">O Valor no Mercado de Trabalho</h2>
              <p>
                Desenvolvedores fullstack são altamente valorizados porque:
              </p>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li><strong>Versatilidade:</strong> Podem trabalhar em qualquer parte do projeto</li>
                <li><strong>Visão holística:</strong> Entendem como todas as peças se conectam</li>
                <li><strong>Eficiência:</strong> Reduzem necessidade de comunicação entre times</li>
                <li><strong>Resolução de problemas:</strong> Podem debugar issues em toda a stack</li>
                <li><strong>Custo-benefício:</strong> Especialmente valioso para startups e pequenas empresas</li>
              </ol>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Roteiro de Aprendizado Sugerido</h2>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li>HTML, CSS e JavaScript fundamentais (2-3 meses)</li>
                <li>React ou outro framework front-end (2-3 meses)</li>
                <li>Node.js e Express para back-end (2-3 meses)</li>
                <li>Bancos de dados SQL e NoSQL (1-2 meses)</li>
                <li>Git e ferramentas de desenvolvimento (contínuo)</li>
                <li>Projetos práticos integrando tudo (contínuo)</li>
              </ol>
              <p className="mt-4">
                Lembre-se: não é necessário dominar tudo antes de começar a construir. 
                Aprenda fazendo e evolua constantemente.
              </p>

              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Conclusão</h2>
              <p>
                O caminho para se tornar um desenvolvedor fullstack é longo, mas cada etapa traz 
                satisfação e novas possibilidades. A versatilidade adquirida abre portas no mercado 
                e permite criar aplicações completas do zero.
              </p>
              <p>
                Não se intimide com a quantidade de tecnologias. Comece pelos fundamentos, 
                construa projetos reais e evolua gradualmente. O importante é dar o primeiro passo 
                e manter a consistência na jornada de aprendizado.
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default CaminhoFullstack;
