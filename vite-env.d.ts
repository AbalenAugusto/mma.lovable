import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";

const ComoIngressar = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container mx-auto px-6 py-16">
      <Link to="/ufc" className="text-sm text-primary hover:underline mb-8 inline-block">← Voltar para Entendendo o UFC</Link>
      <SectionTitle gradient>Como Ingressar no UFC</SectionTitle>

      <div className="space-y-6 mt-10">
        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">O Caminho para o UFC</h3>
          <p className="text-txt-secondary leading-relaxed">
            Chegar ao UFC é o sonho de todo lutador de MMA, mas é um caminho que exige anos de dedicação, treinamento e vitórias. Não existe uma única fórmula — diferentes lutadores chegaram ao topo por caminhos distintos.
          </p>
        </div>

        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">Principais Caminhos</h3>
          <div className="space-y-6">
            {[
              {
                titulo: "1. Dana White's Contender Series (DWCS)",
                desc: "Série de lutas onde lutadores competem diretamente pela chance de ganhar um contrato com o UFC. Dana White assiste ao vivo e oferece contratos após lutas impressionantes.",
                detalhes: ["Temporadas anuais com vários episódios", "Lutadores são selecionados de todo o mundo", "Performance importa: finalizações e KOs são valorizados", "Nem sempre o vencedor ganha contrato — o estilo conta"],
              },
              {
                titulo: "2. The Ultimate Fighter (TUF)",
                desc: "Reality show onde lutadores moram juntos e competem em um torneio eliminatório. O vencedor ganha um contrato com o UFC.",
                detalhes: ["Formato de reality show com treinadores famosos", "Temporadas temáticas (divisões específicas, nacionalidades)", "Revelou estrelas como Kamaru Usman, Kelvin Gastelum e Michael Chiesa", "33+ temporadas desde 2005"],
              },
              {
                titulo: "3. Organizações Regionais/Menores",
                desc: "Construir um cartel impressionante em organizações menores e ser notado pelo matchmaking do UFC.",
                detalhes: ["LFA, Cage Warriors, Invicta FC, Brave CF são 'feeders' comuns", "Cartel invicto ou dominante aumenta as chances", "Scouts do UFC monitoram organizações ao redor do mundo", "Ex: Khamzat Chimaev veio do Brave CF"],
              },
              {
                titulo: "4. Background em Outras Disciplinas",
                desc: "Atletas de elite em wrestling, Jiu-Jitsu, boxe ou kickboxing podem ser contratados diretamente.",
                detalhes: ["Medalhistas olímpicos (wrestling, judo) frequentemente recebem ofertas", "Campeões mundiais de BJJ, kickboxing ou Muay Thai", "Ex: Henry Cejudo (ouro olímpico), Alex Pereira (campeão GLORY)", "Ex: Mackenzie Dern (campeã mundial de BJJ)"],
              },
            ].map((caminho) => (
              <div key={caminho.titulo} className="border-l-2 border-primary pl-4">
                <h4 className="font-heading font-bold text-lg mb-1">{caminho.titulo}</h4>
                <p className="text-sm text-txt-secondary mb-3">{caminho.desc}</p>
                <ul className="space-y-1">
                  {caminho.detalhes.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="text-primary mt-0.5">•</span> {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">Requisitos Básicos</h3>
          <ul className="space-y-2">
            {[
              "Idade mínima: 18 anos (maioria dos lutadores debuta entre 22-28 anos)",
              "Licença de lutador profissional válida",
              "Exames médicos completos (ressonância cerebral, exames de sangue, cardíacos)",
              "Registro limpo na USADA (antidoping)",
              "Cartel profissional sólido (normalmente 5+ lutas profissionais)",
              "Treinamento em múltiplas disciplinas (striking + grappling no mínimo)",
              "Filiação a um campo de treinamento reconhecido",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-txt-secondary">
                <span className="text-primary font-bold mt-0.5">→</span> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">Dicas de Quem Chegou Lá</h3>
          <div className="space-y-4">
            {[
              { autor: "Khabib Nurmagomedov", frase: "Treine todos os dias como se fosse a coisa mais importante da sua vida — porque é." },
              { autor: "Georges St-Pierre", frase: "Não importa o quão talentoso você é. Sem disciplina, você não chega a lugar nenhum." },
              { autor: "Amanda Nunes", frase: "Acredite em você mesmo quando ninguém mais acreditar. É o primeiro passo." },
              { autor: "Charles Oliveira", frase: "Eu vim da favela. Se eu consegui, qualquer um com dedicação consegue." },
            ].map((q) => (
              <blockquote key={q.autor} className="border-l-2 border-primary/50 pl-4 italic text-sm text-txt-secondary">
                "{q.frase}" <span className="text-primary font-bold not-italic">— {q.autor}</span>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

export default ComoIngressar;
