import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";

const sections = [
  { icon: "❓", title: "O que é o UFC", desc: "Uma introdução à maior organização de MMA do mundo.", href: "/ufc/oque-e" },
  { icon: "⚖️", title: "Divisões e Rankings", desc: "Como funciona a divisão de pesos e o sistema de ranking.", href: "/ufc/divisoes" },
  { icon: "🔲", title: "O Octógono", desc: "A arena icônica onde tudo acontece.", href: "/ufc/octogono" },
  { icon: "📋", title: "Regras e Regulamentos", desc: "Todas as regras dentro e fora do octógono.", href: "/ufc/regras" },
  { icon: "🎯", title: "Como Ingressar no UFC", desc: "Os processos para se tornar um lutador UFC.", href: "/ufc/como-ingressar" },
  { icon: "📺", title: "Onde Assistir", desc: "Onde passa e onde foi transmitido ao longo dos anos.", href: "/ufc/onde-assistir" },
  { icon: "📖", title: "Eras do UFC", desc: "O desenrolar das eras, seus avanços e marcos.", href: "/ufc/eras" },
];

const UFCHub = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container mx-auto px-6 py-16">
      <SectionTitle gradient>Entendendo o UFC</SectionTitle>
      <p className="max-w-[700px] mx-auto text-center text-txt-secondary leading-relaxed mb-16">
        Tudo o que você precisa saber sobre o Ultimate Fighting Championship — da história às regras, das divisões às eras que moldaram o esporte.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sections.map((s) => (
          <Link
            key={s.href}
            to={s.href}
            className="p-7 bg-card/60 border border-border rounded-lg transition-all duration-300 hover:border-primary hover:-translate-y-1 group"
          >
            <span className="text-4xl block mb-4">{s.icon}</span>
            <h3 className="font-heading text-xl font-bold mb-2">{s.title}</h3>
            <p className="text-sm text-txt-secondary leading-relaxed">{s.desc}</p>
          </Link>
        ))}
      </div>

      {/* Quick info blocks */}
      <div className="mt-20 space-y-6">
        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">O que é o UFC?</h3>
          <p className="text-txt-secondary leading-relaxed">
            O Ultimate Fighting Championship (UFC) é a maior organização de artes marciais mistas (MMA) do mundo. Fundada em 1993 nos Estados Unidos, a organização promove eventos que reúnem os melhores lutadores do planeta, competindo em diversas categorias de peso dentro de um octógono — a arena icônica que se tornou sinônimo do esporte. Com eventos semanais transmitidos para mais de 170 países, o UFC revolucionou o mundo das lutas e transformou o MMA no esporte de combate de maior crescimento global.
          </p>
        </div>

        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">O Octógono</h3>
          <p className="text-txt-secondary leading-relaxed mb-4">
            O Octógono é a arena oficial do UFC — uma estrutura octogonal de 30 pés (9,1 metros) de diâmetro, cercada por uma grade de aço de 6 pés (1,8 metros) de altura. O design foi concebido para garantir segurança aos lutadores e visibilidade ao público, eliminando cantos onde um lutador poderia ficar preso.
          </p>
          <ul className="space-y-2">
            {["Diâmetro: 30 pés (9,1 metros)", "Área total: 750 pés² (69,7 m²)", "Grade de aço com 6 pés de altura", "Chão acolchoado com lona sobre espuma", "8 lados iguais"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-txt-secondary">
                <span className="text-primary font-bold">→</span> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">Regras Unificadas do MMA</h3>
          <p className="text-txt-secondary leading-relaxed mb-4">
            As lutas do UFC seguem as Regras Unificadas de MMA, que incluem:
          </p>
          <ul className="space-y-2">
            {[
              "Rounds de 5 minutos (3 rounds normais, 5 para disputas de título)",
              "Vitória por KO/TKO, Finalização (Submission), Decisão dos Juízes ou Desqualificação",
              "Faltas: cabeçadas, dedos nos olhos, golpes na nuca, chutes em oponente caído na cabeça",
              "Controle de peso obrigatório: lutadores devem bater o peso da divisão",
              "Luvas de 4oz obrigatórias",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-txt-secondary">
                <span className="text-primary font-bold mt-0.5">→</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

export default UFCHub;
