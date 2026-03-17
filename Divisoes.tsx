import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FighterCard from "@/components/FighterCard";
import SectionTitle from "@/components/SectionTitle";
import { DATA } from "@/data/mmaData";

const Lendas = () => {
  const [showAposentados, setShowAposentados] = useState(false);
  const fighters = showAposentados ? DATA.lendas.aposentados : DATA.lendas.ativos;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 py-16">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-12">
          <SectionTitle gradient className="mb-0 text-left">LENDAS</SectionTitle>
          <div className="flex items-center gap-3 bg-card border border-border rounded-full px-4 py-2">
            <span className={`font-condensed text-sm font-bold uppercase ${!showAposentados ? "text-foreground" : "text-muted-foreground"}`}>
              Ativos
            </span>
            <button
              onClick={() => setShowAposentados(!showAposentados)}
              className={`relative w-14 h-7 rounded-full transition-colors ${showAposentados ? "bg-primary" : "bg-secondary"}`}
            >
              <span className={`absolute top-0.5 w-6 h-6 rounded-full transition-all ${showAposentados ? "left-[30px] bg-foreground" : "left-0.5 bg-muted-foreground"}`} />
            </button>
            <span className={`font-condensed text-sm font-bold uppercase ${showAposentados ? "text-foreground" : "text-muted-foreground"}`}>
              Aposentados
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {fighters.map((f) => (
            <FighterCard key={f.nome} nome={f.nome} divisao={f.divisao} record={f.record} pais={f.pais} showChampTag={false} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Lendas;
