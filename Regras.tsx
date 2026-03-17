import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import { DATA } from "@/data/mmaData";
import { Search } from "lucide-react";

const allFighters = [
  ...DATA.campeoes_atuais.masculino,
  ...DATA.campeoes_atuais.feminino,
  ...DATA.lendas.ativos.map(f => ({ ...f, slug: f.nome.toLowerCase().replace(/\s+/g, "-"), p4p: null, peso: "" })),
  ...DATA.lendas.aposentados.map(f => ({ ...f, slug: f.nome.toLowerCase().replace(/\s+/g, "-"), p4p: null, peso: "" })),
];

const TodosLutadores = () => {
  const [search, setSearch] = useState("");
  const filtered = allFighters.filter((f) =>
    f.nome.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 py-16">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-12">
          <SectionTitle gradient className="mb-0">Todos os Lutadores</SectionTitle>
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar lutador..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-[280px] h-11 pl-5 pr-12 bg-card border border-border rounded-full text-foreground font-body text-sm focus:outline-none focus:border-primary focus:shadow-[0_0_12px_rgba(220,38,38,0.3)] transition-all"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
          {filtered.map((f) => (
            <div key={f.nome} className="bg-card border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary hover:-translate-y-1 cursor-pointer">
              <div className="w-full h-[200px] bg-gradient-to-b from-[#f3f4f6] to-[#e5e7eb] flex items-center justify-center text-6xl opacity-40">
                👤
              </div>
              <div className="p-3 bg-card">
                <div className="text-lg mb-1">{f.pais}</div>
                <div className="font-condensed text-[10px] font-bold uppercase text-primary tracking-wide">{f.divisao}</div>
                <div className="font-heading text-sm font-bold uppercase leading-tight mt-1">{f.nome}</div>
                <div className="font-condensed text-[11px] text-muted-foreground mt-1">{f.record}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TodosLutadores;
