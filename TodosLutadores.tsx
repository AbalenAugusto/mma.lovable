import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import FighterLink from "@/components/FighterLink";
import { DATA } from "@/data/mmaData";

const HistoriaCampeoes = () => {
  const [gender, setGender] = useState<"masculino" | "feminino">("masculino");
  const divisions = DATA.campeoes_historico[gender];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 py-16">
        <div className="flex items-center justify-center gap-5 mb-4">
          <span className="text-4xl">🏆</span>
          <SectionTitle gradient className="mb-0">Linha do Tempo dos Campeões UFC</SectionTitle>
          <span className="text-4xl">🏆</span>
        </div>

        {/* Gender toggle */}
        <div className="flex justify-center mb-12">
          <div className="flex gap-2 p-1.5 bg-card/60 border border-border rounded-lg">
            {(["masculino", "feminino"] as const).map((g) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`font-condensed text-sm font-bold uppercase tracking-wide px-8 py-2.5 rounded-md transition-all ${
                  gender === g ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"
                }`}
              >
                {g === "masculino" ? "MASCULINO" : "FEMININO"}
              </button>
            ))}
          </div>
        </div>

        {/* Divisions */}
        <div className="space-y-14 animate-fade-in" key={gender}>
          {divisions.map((div) => (
            <div key={div.badge} className="border-l-[3px] border-primary pl-5">
              <div className="flex items-center gap-3 mb-5">
                <span className="bg-primary text-background font-heading text-xs font-black px-2.5 py-1 rounded">
                  {div.badge}
                </span>
                <h3 className="font-heading text-xl font-bold uppercase text-primary">{div.titulo}</h3>
              </div>

              <div className="flex gap-0 overflow-x-auto pb-4 scrollbar-thin">
                {div.champs.map((champ, i) => (
                  <div key={i} className="flex items-center">
                    <div
                      className={`flex-shrink-0 w-[270px] bg-card/60 border rounded-lg overflow-hidden transition-all hover:-translate-y-1 ${
                        champ.c ? "border-2 border-gold shadow-[0_0_24px_rgba(212,160,23,0.25)]" : "border-border hover:border-primary"
                      }`}
                    >
                      {/* Photo placeholder */}
                      <div className="w-full h-[200px] bg-[#161010] flex items-center justify-center text-5xl opacity-15">
                        👤
                      </div>
                      <div className="p-4">
                        <div className="font-condensed text-sm font-bold text-gold mb-1">{champ.p}</div>
                        <FighterLink name={champ.n} className="font-heading text-base font-bold uppercase block">{champ.n}</FighterLink>
                        <p className="text-xs text-txt-secondary mt-1 leading-relaxed">{champ.d}</p>
                        {champ.c && (
                          <span className="mt-2 inline-block bg-primary text-primary-foreground font-heading text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                            Campeão Atual
                          </span>
                        )}
                      </div>
                    </div>
                    {i < div.champs.length - 1 && (
                      <div className="w-5 h-0.5 bg-primary flex-shrink-0 relative">
                        <span className="absolute -right-2 -top-2.5 text-primary text-lg">›</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HistoriaCampeoes;
