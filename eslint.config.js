import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";

const OndeAssistir = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container mx-auto px-6 py-16">
      <Link to="/ufc" className="text-sm text-primary hover:underline mb-8 inline-block">← Voltar para Entendendo o UFC</Link>
      <SectionTitle gradient>Onde Assistir</SectionTitle>

      <div className="space-y-6 mt-10">
        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">Transmissão no Brasil</h3>
          <div className="space-y-4">
            {[
              { plataforma: "UFC Fight Pass", desc: "Plataforma de streaming oficial do UFC. Todas as lutas ao vivo, biblioteca completa de eventos passados, Dana White's Contender Series e conteúdo exclusivo.", tipo: "Streaming (assinatura)" },
              { plataforma: "ESPN / ESPN+ (EUA)", desc: "Nos Estados Unidos, a ESPN detém os direitos de transmissão. PPVs são vendidos através do ESPN+.", tipo: "TV / Streaming" },
              { plataforma: "Band (Brasil)", desc: "A Band transmitiu UFC no Brasil em TV aberta por vários anos, levando o esporte a milhões de brasileiros.", tipo: "TV Aberta (histórico)" },
              { plataforma: "Combate / Globo", desc: "O canal Combate e a Globo já transmitiram eventos do UFC no Brasil, especialmente cards com brasileiros.", tipo: "TV por assinatura (histórico)" },
            ].map((p) => (
              <div key={p.plataforma} className="p-4 bg-background/50 rounded border border-border">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-heading font-bold">{p.plataforma}</h4>
                  <span className="font-condensed text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">{p.tipo}</span>
                </div>
                <p className="text-sm text-txt-secondary">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">Tipos de Eventos</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { tipo: "UFC (Numerado)", desc: "Os maiores eventos com disputas de título e super lutas. Ex: UFC 300, UFC 301. Geralmente aos sábados.", freq: "~1 por mês" },
              { tipo: "UFC Fight Night", desc: "Eventos semanais com lutas de alta qualidade. Transmitidos no ESPN+ ou Fight Pass.", freq: "Quase toda semana" },
              { tipo: "UFC on ESPN", desc: "Eventos intermediários transmitidos na ESPN. Cards fortes sem ser numerados.", freq: "Vários por ano" },
            ].map((e) => (
              <div key={e.tipo} className="p-4 bg-background/50 rounded border border-border">
                <h4 className="font-heading font-bold text-sm mb-1">{e.tipo}</h4>
                <p className="text-xs text-txt-secondary mb-2">{e.desc}</p>
                <span className="font-condensed text-xs text-primary">{e.freq}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">História da Transmissão</h3>
          <ul className="space-y-3">
            {[
              { ano: "1993-2001", desc: "Pay-Per-View nos EUA. Difícil acesso internacional." },
              { ano: "2001-2005", desc: "Zuffa tenta expandir. O UFC é banido de muitos canais." },
              { ano: "2005", desc: "The Ultimate Fighter na Spike TV — explosão de audiência." },
              { ano: "2011", desc: "Acordo com a Fox nos EUA — UFC em TV aberta pela primeira vez." },
              { ano: "2012", desc: "UFC chega ao Globo/Combate no Brasil." },
              { ano: "2014", desc: "Lançamento do UFC Fight Pass — streaming próprio." },
              { ano: "2019", desc: "Mega acordo com ESPN nos EUA (US$ 1.5 bilhão por 5 anos)." },
              { ano: "2023", desc: "UFC continua expandindo a presença global de transmissão." },
            ].map((item) => (
              <li key={item.ano} className="flex items-start gap-3 text-sm text-txt-secondary">
                <span className="font-condensed font-bold text-primary min-w-[80px]">{item.ano}</span>
                <span>{item.desc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">Horários Típicos (Horário de Brasília)</h3>
          <ul className="space-y-2">
            {[
              "Card Preliminar: geralmente começa às 19h-20h",
              "Card Principal: geralmente começa às 23h-00h",
              "Main Event: geralmente entre 01h-02h da madrugada",
              "Eventos na Ásia/Oceania: horários da manhã/tarde no Brasil",
              "Eventos no Brasil: horários mais acessíveis (tarde/noite)",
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

export default OndeAssistir;
