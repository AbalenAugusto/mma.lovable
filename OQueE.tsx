import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";

const noticias = [
  { title: "A Superação de Charles Oliveira", category: "MATÉRIA", desc: "Da infância marcada pela doença até o topo do UFC — a incrível jornada do Do Bronx.", date: "Mar 2026" },
  { title: "Resumo da Semana UFC", category: "SEMANAL", desc: "Resultados, rumores de lutas e as novidades mais quentes do mundo do MMA.", date: "Mar 2026" },
  { title: "Khabib vs McGregor: A Maior Rivalidade", category: "MATÉRIA", desc: "A história completa da rivalidade que transcendeu o octógono e dividiu o mundo.", date: "Fev 2026" },
  { title: "Análise: UFC 323", category: "ANÁLISE", desc: "Breakdown completo do card, estatísticas e resultados do último grande evento.", date: "Fev 2026" },
  { title: "Sean Strickland: A Mente por Trás do Lutador", category: "MATÉRIA", desc: "Como uma infância conturbada moldou um dos lutadores mais polêmicos do UFC.", date: "Jan 2026" },
  { title: "A Era Dourada do Pride FC", category: "HISTÓRIA", desc: "O auge do MMA japonês e como ele influenciou o UFC que conhecemos hoje.", date: "Jan 2026" },
];

const Noticias = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container mx-auto px-6 py-16">
      <SectionTitle gradient>Notícias & Matérias</SectionTitle>
      <p className="max-w-[700px] mx-auto text-center text-txt-secondary leading-relaxed mb-16">
        Análises de lutas, matérias contando histórias e temas, resumos semanais e muito mais.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {noticias.map((n) => (
          <article
            key={n.title}
            className="bg-card/60 border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary hover:-translate-y-1 cursor-pointer group"
          >
            {/* Image placeholder */}
            <div className="w-full h-[180px] bg-[#161010] flex items-center justify-center text-4xl opacity-20">
              📰
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-condensed text-[11px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded">
                  {n.category}
                </span>
                <span className="font-condensed text-[11px] text-muted-foreground">{n.date}</span>
              </div>
              <h3 className="font-heading text-lg font-bold uppercase leading-tight mb-2 group-hover:text-primary transition-colors">
                {n.title}
              </h3>
              <p className="text-sm text-txt-secondary leading-relaxed">{n.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
    <Footer />
  </div>
);

export default Noticias;
