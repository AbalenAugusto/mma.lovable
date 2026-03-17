import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const homeCards = [
  { title: "Atletas", desc: "Campeões, lendas e todos os lutadores do UFC", href: "/atletas", icon: "🥊" },
  { title: "UFC", desc: "Divisões, regras, eras e como tudo funciona", href: "/ufc", icon: "🏟️" },
  { title: "Artes Marciais", desc: "As disciplinas que formam o MMA moderno", href: "/artes-marciais", icon: "🥋" },
  { title: "Notícias", desc: "Análises, matérias e resumos da semana", href: "/noticias", icon: "📰" },
  { title: "Rankings", desc: "P4P e rankings por divisão atualizados", href: "/atletas/rankings", icon: "📊" },
  { title: "Sobre Nós", desc: "Conheça o projeto Muito Murro Aqui", href: "/sobre", icon: "💪" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO - matching reference model */}
      <section
        className="relative min-h-[600px] flex items-center justify-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--red-dark)) 100%)",
        }}
      >
        {/* Left fighter placeholder */}
        <div className="absolute left-[5%] bottom-[10%] w-[280px] h-[400px] border-2 border-dashed border-border rounded-lg hidden lg:flex items-center justify-center text-sm text-muted-foreground opacity-60 z-[1]">
          [ILUSTRAÇÃO LUTADOR<br />ESQUERDA]
        </div>

        {/* Center logo */}
        <div className="relative z-[2] text-center">
          <div className="w-[600px] max-w-[90vw] h-[300px] bg-white/[0.08] rounded-xl border-[3px] border-dashed border-border flex flex-col items-center justify-center mx-auto" style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.6))" }}>
            <h1 className="font-heading text-[clamp(40px,8vw,72px)] font-black uppercase leading-none tracking-wider">
              <span className="text-primary">MUITO</span>{" "}
              <span className="text-foreground">MURRO</span>
            </h1>
            <p className="font-heading text-[clamp(20px,4vw,36px)] font-black uppercase text-gold mt-1">
              AQUI
            </p>
            <p className="font-condensed text-sm text-muted-foreground mt-3 tracking-widest uppercase">
              Com punho e efeitos
            </p>
          </div>
        </div>

        {/* Right fighter placeholder */}
        <div className="absolute right-[5%] bottom-[10%] w-[280px] h-[400px] border-2 border-dashed border-border rounded-lg hidden lg:flex items-center justify-center text-sm text-muted-foreground opacity-60 z-[1]">
          [ILUSTRAÇÃO LUTADOR<br />DIREITA]
        </div>
      </section>

      {/* Cards Grid */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {homeCards.map((card) => (
            <Link
              key={card.href}
              to={card.href}
              className="flex flex-col gap-3 p-7 bg-card/60 border border-border rounded-lg transition-all duration-300 hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(153,27,27,0.3)] group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <span className="text-[56px]">{card.icon}</span>
              <h3 className="font-heading text-2xl font-bold uppercase text-foreground">{card.title}</h3>
              <p className="text-sm text-txt-secondary leading-relaxed">{card.desc}</p>
              <span className="mt-auto pt-3 font-condensed text-sm font-bold uppercase tracking-widest text-primary">
                Explorar →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
