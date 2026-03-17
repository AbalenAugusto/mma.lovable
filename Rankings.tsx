import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";

const cards = [
  { title: "Campeões Atuais", desc: "Os 12 campeões reinantes: 9 masculinos e 3 femininos", href: "/atletas/campeoes", icon: "🏆" },
  { title: "Lendas e Ex-Campeões", desc: "Guerreiros aposentados, ex-campeões e membros do Hall da Fama", href: "/atletas/lendas", icon: "⭐" },
  { title: "História dos Campeões", desc: "Linha do tempo completa de todas as divisões", href: "/atletas/historia", icon: "📜" },
  { title: "Todos os Lutadores", desc: "Roster completo do UFC em ordem alfabética", href: "/atletas/todos", icon: "👥" },
  { title: "Rankings", desc: "P4P e rankings por divisão atualizados", href: "/atletas/rankings", icon: "📊" },
];

const AtletasHub = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container mx-auto px-6 py-16">
      <SectionTitle gradient>ATLETAS</SectionTitle>
      <p className="max-w-[700px] mx-auto text-center text-txt-secondary leading-relaxed mb-16">
        Conheça os guerreiros do octógono. Desde os campeões atuais que dominam suas divisões até as lendas
        aposentadas que fizeram história no UFC.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cards.map((c) => (
          <Link
            key={c.href}
            to={c.href}
            className="bg-card border border-border rounded-lg p-10 transition-all duration-300 hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(220,38,38,0.3)] relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            <span className="text-5xl block mb-5">{c.icon}</span>
            <h3 className="font-heading text-2xl font-bold uppercase mb-3">{c.title}</h3>
            <p className="text-sm text-txt-secondary leading-relaxed mb-5">{c.desc}</p>
            <span className="font-condensed text-sm font-bold uppercase tracking-widest text-primary">
              VER TODOS →
            </span>
          </Link>
        ))}
      </div>
    </div>
    <Footer />
  </div>
);

export default AtletasHub;
