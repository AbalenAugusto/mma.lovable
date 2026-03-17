import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import FighterLink from "@/components/FighterLink";
import { DATA } from "@/data/mmaData";

const Rankings = () => {
  const [gender, setGender] = useState<"masculino" | "feminino">("masculino");
  const [view, setView] = useState<"p4p" | "divisao">("p4p");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 py-16">
        <SectionTitle gradient>Rankings UFC</SectionTitle>

        {/* Toggles */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <div className="flex gap-2 p-1.5 bg-card/60 border border-border rounded-lg">
            {(["p4p", "divisao"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`font-condensed text-sm font-bold uppercase px-6 py-2.5 rounded-md transition-all ${
                  view === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-primary/10"
                }`}
              >
                {v === "p4p" ? "P4P" : "POR DIVISÃO"}
              </button>
            ))}
          </div>
          <div className="flex gap-2 p-1.5 bg-card/60 border border-border rounded-lg">
            {(["masculino", "feminino"] as const).map((g) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`font-condensed text-sm font-bold uppercase px-6 py-2.5 rounded-md transition-all ${
                  gender === g ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-primary/10"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {view === "p4p" ? (
          <div className="max-w-[800px] mx-auto space-y-2.5 animate-fade-in" key={`p4p-${gender}`}>
            {DATA.p4p[gender].map((f) => (
              <div
                key={f.pos}
                className={`flex items-center gap-5 px-5 py-4 bg-card/60 border rounded-lg transition-all hover:border-primary hover:translate-x-1 ${
                  f.champ ? "border-l-[3px] border-l-gold border-t-border border-r-border border-b-border" : "border-border"
                }`}
              >
                <span className={`font-heading text-xl font-black w-9 text-center ${f.champ ? "text-gold" : "text-muted-foreground"}`}>
                  {f.pos}
                </span>
                <span className="text-2xl opacity-30">👤</span>
                <div className="flex-1">
                  <FighterLink name={f.nome} className="font-heading text-lg font-bold uppercase block">{f.nome}</FighterLink>
                  <div className="font-condensed text-sm text-muted-foreground uppercase tracking-wide mt-0.5">{f.divisao}</div>
                </div>
                {f.champ && (
                  <span className="bg-gradient-to-r from-gold to-[#f0d060] text-accent-foreground font-heading text-[11px] font-bold px-2.5 py-1 rounded">
                    CAMPEÃO
                  </span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in" key={`div-${gender}`}>
            {DATA.divisoes[gender].map((div) => (
              <div key={div.nome} className="bg-card/60 border border-border rounded-lg overflow-hidden">
                <div className="bg-primary/10 border-b border-border px-5 py-3.5 flex items-center gap-2.5">
                  <span className="bg-primary text-background font-heading text-[11px] font-black px-2 py-0.5 rounded">{div.lbs}</span>
                  <h3 className="font-heading text-base font-bold uppercase">{div.nome}</h3>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-3 px-3.5 py-2.5 bg-gold/10 border border-gold/20 rounded-md mb-2.5">
                    <span>👑</span>
                    <FighterLink name={div.campeao} className="font-heading text-sm font-bold uppercase text-gold">{div.campeao}</FighterLink>
                  </div>
                  {div.contendores.map((c, i) => (
                    <div key={c} className="flex items-center gap-2.5 py-1.5 border-b border-border/40 last:border-0 text-sm text-txt-secondary">
                      <span className="font-heading text-xs font-bold text-muted-foreground w-5">{i + 1}</span>
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Rankings;
