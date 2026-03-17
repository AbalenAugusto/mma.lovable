import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tabs = ["Perfil", "Biografia", "Estrada para a Glória", "Atualmente", "Carreira no UFC"];

const IslamProfile = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div className="relative h-[420px] bg-[#0a0606] overflow-hidden flex items-end">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a0a] to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(220,38,38,0.08)_0%,transparent_60%)]" />
        <div className="absolute right-[10%] top-0 bottom-0 w-[45%] max-w-[500px] flex items-end justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[#151010] flex flex-col items-center justify-center gap-2">
            <span className="text-5xl opacity-25">📸</span>
            <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest">Foto Hero do Atleta</span>
          </div>
          <div className="w-full h-full bg-gradient-to-t from-background to-transparent relative z-10" />
        </div>
        <div className="relative z-20 w-full max-w-[1100px] mx-auto px-12 pb-11">
          <div className="inline-flex items-center gap-1.5 bg-background/70 border border-primary/40 text-primary font-condensed text-[11px] font-semibold px-3.5 py-1 rounded uppercase tracking-widest mb-3.5">
            <span className="w-[7px] h-[7px] bg-primary rounded-full animate-pulse-glow" />
            Ativo · Title Holder · #1 PFP
          </div>
          <h1 className="font-heading text-[58px] font-black uppercase leading-[0.95] tracking-wider">
            ISLAM<br />
            <span className="text-primary">MAKHACHEV</span>
          </h1>
          <div className="font-condensed text-base text-muted-foreground mt-2.5 uppercase tracking-widest">
            Peso Meio-Médio · Bicampeão UFC
          </div>
          <div className="flex gap-5 mt-4">
            <div><div className="font-heading text-[32px] font-black leading-none text-green-fight">28</div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider mt-0.5">Vitórias</div></div>
            <div><div className="font-heading text-[32px] font-black leading-none text-red-light">1</div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider mt-0.5">Derrota</div></div>
            <div><div className="font-heading text-[32px] font-black leading-none text-gold">16</div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider mt-0.5">Sequência</div></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-[68px] z-40 bg-background/95 backdrop-blur-xl border-b border-border">
        <div className="max-w-[1100px] mx-auto px-6 flex overflow-x-auto scrollbar-none">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`font-condensed text-sm font-semibold uppercase tracking-widest whitespace-nowrap px-5 py-4 border-b-2 transition-colors ${
                activeTab === i
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-txt-secondary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-[1100px] mx-auto px-6 py-11 animate-fade-in" key={activeTab}>
        {activeTab === 0 && <TabPerfil />}
        {activeTab === 1 && <TabBiografia />}
        {activeTab === 2 && <TabEstrada />}
        {activeTab === 3 && <TabAtualmente />}
        {activeTab === 4 && <TabCarreira />}
      </div>

      <Footer />
    </div>
  );
};

const DataRow = ({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) => (
  <div className="flex justify-between items-center py-2.5 border-b border-border/40 last:border-0 text-sm">
    <span className="font-condensed text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
    <span className={`font-semibold ${valueColor || "text-foreground"}`}>{value}</span>
  </div>
);

const BarStat = ({ label, value, pct, color = "bg-gradient-to-r from-primary to-red-light" }: { label: string; value: string; pct: number; color?: string }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1.5">
      <span className="font-condensed text-xs text-txt-secondary">{label}</span>
      <span className="font-heading text-base font-bold text-gold">{value}</span>
    </div>
    <div className="h-2 bg-[#1f1f1f] rounded-full overflow-hidden">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  </div>
);

/* ====== TAB 0 — PERFIL ====== */
const TabPerfil = () => (
  <div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-7">
      <div className="bg-card/60 border border-border rounded-lg p-6">
        <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">Dados Pessoais</div>
        <h2 className="font-heading text-2xl font-black uppercase border-l-4 border-primary pl-3.5 mb-5">Perfil</h2>
        <div className="grid grid-cols-3 gap-x-7 gap-y-5 mb-5">
          <div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Nacionalidade</div><div className="font-condensed text-lg font-bold mt-0.5">🇷🇺 Rússia</div></div>
          <div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Idade</div><div className="font-condensed text-lg font-bold mt-0.5">34</div></div>
          <div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Peso</div><div className="font-condensed text-lg font-bold mt-0.5">154.5 lbs</div></div>
        </div>
        <div className="grid grid-cols-3 gap-x-7 gap-y-5 mb-5">
          <div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Altura</div><div className="font-condensed text-lg font-bold mt-0.5">1,78 m</div></div>
          <div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Envergadura</div><div className="font-condensed text-lg font-bold mt-0.5">1,79 m</div></div>
          <div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Alcance</div><div className="font-condensed text-lg font-bold mt-0.5">40.5"</div></div>
        </div>
        <div className="mb-5"><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Divisão Atual</div><div className="font-condensed text-base font-bold mt-0.5">Peso Meio-Médio (Welterweight)</div></div>
        <div className="mb-5"><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Estilo Principal</div><div className="font-condensed text-[15px] font-bold mt-0.5 text-gold">Sambo / Wrestling / BJJ</div></div>
        <div className="mb-5"><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Equipe</div><div className="font-condensed text-[15px] font-bold mt-0.5">AKA – American Kickboxing Academy</div></div>
        <div className="grid grid-cols-2 gap-x-7">
          <div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Estreia UFC</div><div className="font-condensed text-lg font-bold mt-0.5">23.05.2015</div></div>
          <div><div className="font-condensed text-[10px] text-primary uppercase tracking-wider">Profissional desde</div><div className="font-condensed text-lg font-bold mt-0.5">2010</div></div>
        </div>
      </div>
      <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center min-h-[400px]">
        <span className="text-5xl opacity-25">📸</span>
        <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest mt-2">Foto do Atleta<br/>com Cinturão</span>
      </div>
    </div>

    {/* Record */}
    <div className="bg-card/60 border border-border rounded-lg p-6">
      <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">Cartel Oficial</div>
      <h2 className="font-heading text-2xl font-black uppercase border-l-4 border-primary pl-3.5 mb-5">Números</h2>
      <div className="flex gap-0 mb-5">
        {[{ n: 28, l: "Vitórias", c: "text-green-fight" }, { n: 1, l: "Derrota", c: "text-red-light" }, { n: 13, l: "Finalizações", c: "text-gold" }].map((item) => (
          <div key={item.l} className="flex-1 text-center border-r border-border last:border-0">
            <div className={`font-heading text-5xl font-black leading-none ${item.c}`}>{item.n}</div>
            <div className="font-condensed text-[10px] text-primary uppercase tracking-wider mt-1">{item.l}</div>
          </div>
        ))}
      </div>
      {[{ l: "Finalizações", w: 46, n: 13, c: "bg-gold" }, { l: "KO/TKO", w: 18, n: 5, c: "bg-primary" }, { l: "Decisões", w: 36, n: 10, c: "bg-blue-fight" }].map((b) => (
        <div key={b.l} className="flex items-center gap-2.5 mb-1.5">
          <span className="font-condensed text-[11px] text-primary w-24 shrink-0">{b.l}</span>
          <div className="flex-1 h-1.5 bg-[#1f1f1f] rounded-full overflow-hidden"><div className={`h-full rounded-full ${b.c}`} style={{ width: `${b.w}%` }} /></div>
          <span className="font-condensed text-xs text-txt-secondary font-semibold w-6 text-right shrink-0">{b.n}</span>
        </div>
      ))}
    </div>

    {/* Quote */}
    <div className="mt-7 bg-primary/5 border border-primary/20 rounded-lg p-6 border-l-4 border-l-primary">
      <div className="font-heading text-5xl text-primary opacity-50 leading-none">"</div>
      <div className="font-condensed text-xl italic text-foreground mt-1 leading-relaxed">I don't need to talk. I let my hands and my grappling speak for me.</div>
    </div>
  </div>
);

/* ====== TAB 1 — BIOGRAFIA (matching HTML reference) ====== */
const TabBiografia = () => (
  <div>
    <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">A História</div>
    <h2 className="font-heading text-3xl font-black uppercase border-l-4 border-primary pl-3.5 mb-8">BIOGRAFIA</h2>

    {/* Hero Card */}
    <div className="bg-gradient-to-br from-primary/10 to-background/60 border border-primary/30 rounded-lg p-8 mb-11">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="font-condensed text-xs text-primary uppercase tracking-widest mb-1.5">👑 Bicampeão UFC</div>
          <h2 className="font-heading text-4xl font-black uppercase leading-none mb-4">Islam Makhachev</h2>
          <p className="text-base text-txt-secondary leading-relaxed mb-3">
            Islam Makhachev não é apenas um campeão — é o <strong className="text-foreground">produto de uma cultura guerreira milenar</strong>. Nascido em Burshi, uma pequena vila nas montanhas do Daguestão, Islam cresceu onde as artes marciais não são um esporte, mas uma <strong className="text-foreground">forma de vida</strong>.
          </p>
          <p className="text-base text-txt-secondary leading-relaxed mb-3">
            Com 28 vitórias e apenas 1 derrota, Islam conquistou títulos em duas divisões, igualou o recorde lendário de Anderson Silva com 16 vitórias consecutivas, e alcançou o topo do ranking pound-for-pound mundial. Mas por trás dos cinturões dourados está uma história de <strong className="text-foreground">sacrifício familiar, mentorias lendárias e uma determinação inabalável</strong>.
          </p>
          <p className="text-base text-txt-secondary leading-relaxed">
            Do garoto que treinou ao lado de Khabib Nurmagomedov sob a orientação de Abdulmanap, ao homem que domina o octógono com maestria técnica — esta é a jornada de Islam Makhachev.
          </p>
        </div>
        <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center min-h-[320px]">
          <span className="text-5xl opacity-25">📸</span>
          <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest mt-2">Foto de Islam<br/>Hero / Destaque</span>
        </div>
      </div>
    </div>

    {/* Biography blocks - editorial layout matching HTML */}
    {[
      {
        year: "~2000", title: "O Início — 10 Anos de Idade", icon: "🤼", layout: "foto-esquerda",
        photoLabel: "Foto de Islam Jovem\nou Treinando Criança",
        paragraphs: [
          <>Islam começou a treinar aos <strong className="text-foreground">10 anos de idade</strong>, como ele mesmo relatou em entrevistas oficiais do UFC: <em>"Comecei apenas para autodefesa e para ser forte."</em> O que começou como uma busca por proteção pessoal rapidamente se transformou em algo muito maior.</>,
          <>Na cultura dagestandina, o treino de artes marciais não é apenas um esporte — é um rito de passagem. Islam foi introduzido ao wrestling e ao sambo desde cedo, modalidades que formariam a base técnica que o levaria ao topo do mundo anos depois.</>
        ]
      },
      {
        year: "2010", title: "Tornou-se Profissional", icon: "🥊", layout: "foto-direita",
        photoLabel: "Foto de Islam\nInício da Carreira",
        paragraphs: [
          <>Em 2010, Islam deu o salto para o MMA profissional. Nessa época, <strong className="text-foreground">trabalhava como segurança</strong> para se sustentar enquanto perseguia o sonho de se tornar um lutador de elite. Os recursos eram escassos, e cada treino, cada luta, era um investimento feito com sacrifício pessoal e familiar.</>,
          <>Foi durante esses anos iniciais que a família Makhachev tomou uma decisão que mudaria tudo: o irmão de Islam, <strong className="text-gold">Kurban</strong>, desistiu do seu próprio sonho de lutar para que a família pudesse concentrar seus recursos limitados na carreira de Islam.</>
        ]
      },
    ].map((block) => (
      <div key={block.title} className="mb-11">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-base shrink-0">{block.icon}</div>
          <div>
            {block.year && <div className="font-condensed text-[11px] text-muted-foreground uppercase tracking-widest">{block.year}</div>}
            <h3 className="font-heading text-xl font-bold uppercase">{block.title}</h3>
          </div>
        </div>
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${block.layout === "foto-direita" ? "" : ""}`}>
          {block.layout === "foto-esquerda" && (
            <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center min-h-[240px]">
              <span className="text-3xl opacity-25">{block.icon}</span>
              <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest mt-2 text-center whitespace-pre-line">{block.photoLabel}</span>
            </div>
          )}
          <div className="space-y-3">
            {block.paragraphs.map((p, i) => (
              <p key={i} className="text-[15px] text-txt-secondary leading-relaxed">{p}</p>
            ))}
          </div>
          {block.layout === "foto-direita" && (
            <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center min-h-[220px]">
              <span className="text-3xl opacity-25">{block.icon}</span>
              <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest mt-2 text-center whitespace-pre-line">{block.photoLabel}</span>
            </div>
          )}
        </div>
      </div>
    ))}

    {/* Kurban card */}
    <div className="mb-11">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-base shrink-0">👨‍👦</div>
        <h3 className="font-heading text-xl font-bold uppercase">O Sacrifício de Kurban</h3>
      </div>
      <div className="bg-card/60 border border-border rounded-lg p-6 flex gap-5 items-center">
        <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center w-[140px] min-h-[140px] shrink-0">
          <span className="text-3xl opacity-25">👤</span>
          <span className="font-condensed text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Kurban</span>
        </div>
        <div>
          <div className="font-condensed text-[11px] text-primary uppercase tracking-wider">Irmão de Islam</div>
          <div className="font-heading text-xl font-bold uppercase mt-0.5">Kurban Makhachev</div>
          <p className="text-sm text-txt-secondary mt-2.5 leading-relaxed">
            Kurban também sonhava com uma carreira em artes marciais, mas <strong className="text-foreground">desistiu do seu próprio sonho para que a família pudesse financiar a trajetória de Islam</strong>. Esse sacrifício pessoal de Kurban é uma das histórias mais emotivas por trás do campeão — um lembrete constante de por que Islam luta não apenas por si mesmo, mas por toda a família que acreditou nele.
          </p>
        </div>
      </div>
    </div>

    {/* Khabib & Abdulmanap */}
    <div className="mb-11">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-base shrink-0">⭐</div>
        <h3 className="font-heading text-xl font-bold uppercase">Khabib e Abdulmanap Nurmagomedov</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center min-h-[240px]">
          <span className="text-3xl opacity-25">🤼</span>
          <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest mt-2 text-center">Foto de Islam com Khabib<br/>ou com Abdulmanap</span>
        </div>
        <div className="space-y-3">
          <p className="text-[15px] text-txt-secondary leading-relaxed">
            Islam cresceu e treinou ao lado de <strong className="text-foreground">Khabib Nurmagomedov</strong>, seu vizinho desde criança. Os dois eram inseparáveis desde jovens, crescendo juntos não apenas como amigos mas como parceiros de treino desde tenra idade. A competição saudável entre eles forjou ambos como atletas de nível mundial.
          </p>
          <p className="text-[15px] text-txt-secondary leading-relaxed">
            Foi treinado por <strong className="text-gold">Abdulmanap Nurmagomedov</strong>, pai de Khabib e considerado um dos maiores técnicos de MMA da história. Sob sua orientação, Islam desenvolveu uma base técnica incrível em wrestling e sambo que até hoje é sua maior arma dentro do octógono.
          </p>
        </div>
      </div>
    </div>

    {/* Campeão Sambo */}
    <div className="mb-11">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-base shrink-0">🥇</div>
        <div>
          <div className="font-condensed text-[11px] text-muted-foreground uppercase tracking-widest">2016</div>
          <h3 className="font-heading text-xl font-bold uppercase">Campeão Mundial de Combat Sambo</h3>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <p className="text-[15px] text-txt-secondary leading-relaxed">
            Antes mesmo de conquistar o UFC, Islam já havia provado seu valor no cenário mundial do Combat Sambo. Em 2016, tornou-se <strong className="text-foreground">Campeão Mundial de Combat Sambo</strong>, além de ter sido 4 vezes campeão russo e campeão europeu da modalidade.
          </p>
          <p className="text-[15px] text-txt-secondary leading-relaxed">
            Esses títulos não foram apenas troféus — foram a validação de anos de treino rigoroso e a prova de que Islam tinha o que era necessário para competir no mais alto nível das artes marciais.
          </p>
        </div>
        <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center min-h-[200px]">
          <span className="text-3xl opacity-25">🥇</span>
          <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest mt-2 text-center">Foto do Título<br/>Combat Sambo</span>
        </div>
      </div>
    </div>

    {/* Estreia UFC */}
    <div className="mb-11">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-base shrink-0">🛡️</div>
        <div>
          <div className="font-condensed text-[11px] text-muted-foreground uppercase tracking-widest">Maio 2015</div>
          <h3 className="font-heading text-xl font-bold uppercase">Estreia no UFC</h3>
        </div>
      </div>
      <p className="text-[15px] text-txt-secondary leading-relaxed pl-12">
        Islam fez sua estreia no UFC no <strong className="text-foreground">UFC 187</strong>, em maio de 2015, vencendo Leo Kuntz por finalização (mata-leão) aos 2m38s do segundo round. Foi uma entrada triunfante no maior palco das artes marciais mistas.
      </p>
    </div>

    {/* Única Derrota */}
    <div className="mb-11">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-base shrink-0">💔</div>
        <div>
          <div className="font-condensed text-[11px] text-muted-foreground uppercase tracking-widest">Outubro 2015</div>
          <h3 className="font-heading text-xl font-bold uppercase">A Única Derrota</h3>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center min-h-[220px]">
          <span className="text-3xl opacity-25">💔</span>
          <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest mt-2 text-center">Foto de Islam<br/>Momento de Reflexão</span>
        </div>
        <div className="space-y-3">
          <p className="text-[15px] text-txt-secondary leading-relaxed">
            Em sua segunda luta no UFC (UFC 192, outubro de 2015), Islam sofreu sua <strong className="text-foreground">única derrota da carreira</strong> — um KO no primeiro round contra Adriano Martins. Foi um momento devastador, mas também definidor de caráter.
          </p>
          <p className="text-[15px] text-txt-secondary leading-relaxed">
            Em vez de desistir, Islam voltou aos treinos, refocou sua estratégia e desde então <strong className="text-green-fight">nunca mais perdeu uma luta</strong>. Essa capacidade de se recuperar de uma derrota e construir uma sequência histórica de 16 vitórias consecutivas é o que define Islam não apenas como um lutador talentoso, mas como um <strong className="text-foreground">guerreiro mental</strong>.
          </p>
        </div>
      </div>
    </div>

    {/* Primeiro Título */}
    <div className="mb-11">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-base shrink-0">🏆</div>
        <div>
          <div className="font-condensed text-[11px] text-muted-foreground uppercase tracking-widest">Outubro 2022</div>
          <h3 className="font-heading text-xl font-bold uppercase">Primeiro Título UFC</h3>
        </div>
      </div>
      <p className="text-[15px] text-txt-secondary leading-relaxed pl-12">
        No <strong className="text-foreground">UFC 280</strong>, Islam enfrentou Charles Oliveira pela faixa vaga do peso-leve. Utilizando sua maestria em grappling, aplicou um triângulo de mão no segundo round, finalizando Oliveira aos 3m16s e tornando-se o novo <strong className="text-foreground">Campeão Peso-Leve do UFC</strong> — cumprindo um sonho que levou anos de sacrifício para alcançar.
      </p>
    </div>

    {/* Defesas */}
    <div className="mb-11">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-base shrink-0">🛡️</div>
        <div>
          <div className="font-condensed text-[11px] text-muted-foreground uppercase tracking-widest">2023-2024</div>
          <h3 className="font-heading text-xl font-bold uppercase">Defesas de Título</h3>
        </div>
      </div>
      <p className="text-[15px] text-txt-secondary leading-relaxed pl-12">
        Entre 2023 e 2024, Islam defendeu o cinturão peso-leve <strong className="text-foreground">4 vezes</strong> — um recorde da categoria. Venceu Alexander Volkanovski duas vezes consecutivas (decisão e KO), Dustin Poirier por submissão, e Renato Moicano também por submissão. Cada defesa solidificou ainda mais seu legado como um dos maiores peso-leves da história.
      </p>
    </div>

    {/* Bicampeão */}
    <div className="mb-11">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-base shrink-0">👑</div>
        <div>
          <div className="font-condensed text-[11px] text-muted-foreground uppercase tracking-widest">2025</div>
          <h3 className="font-heading text-xl font-bold uppercase">Bicampeão — A Conquista Histórica</h3>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <p className="text-[15px] text-txt-secondary leading-relaxed">
            No <strong className="text-foreground">UFC 322</strong>, em novembro de 2025, Islam fez história ao derrotar Jack Della Maddalena por decisão unânime e conquistar o <strong className="text-foreground">cinturão Peso Meio-Médio</strong>, tornando-se o <strong className="text-gold">11º campeão de duas divisões</strong> na história do UFC.
          </p>
          <p className="text-[15px] text-txt-secondary leading-relaxed">
            Com essa vitória, Islam também igualou o lendário recorde de <strong className="text-foreground">16 vitórias consecutivas de Anderson Silva</strong>, consolidando-se como um dos maiores lutadores pound-for-pound de todos os tempos e alcançando o <strong className="text-gold">#1 do ranking P4P mundial</strong>.
          </p>
        </div>
        <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center min-h-[240px]">
          <span className="text-3xl opacity-25">👑</span>
          <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest mt-2 text-center">Foto de Islam<br/>com Dois Cinturões</span>
        </div>
      </div>
    </div>

    {/* Pessoas Marcantes */}
    <div>
      <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">Pessoas Marcantes</div>
      <h3 className="font-heading text-xl font-black uppercase border-l-4 border-primary pl-3.5 mb-5">Quem Moldou o Campeão</h3>
      <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none">
        {[
          { nome: "Abdulmanap Nurmagomedov", rel: "Treinador Principal", desc: "Pai de Khabib. Formou Islam desde jovem." },
          { nome: "Khabib Nurmagomedov", rel: "Parceiro de Treino / Mentor", desc: "Cresceram juntos. Amigo, rival e irmão." },
          { nome: "Javier Mendez", rel: "Head Coach AKA", desc: "Técnico principal na American Kickboxing Academy." },
          { nome: "Kurban Makhachev", rel: "Irmão", desc: "Sacrificou seu sonho para apoiar Islam." },
        ].map((p) => (
          <div key={p.nome} className="flex-shrink-0 w-[180px] bg-card/60 border border-border rounded-lg overflow-hidden">
            <div className="h-[140px] bg-[#151010] flex items-center justify-center">
              <span className="text-4xl opacity-20">👤</span>
            </div>
            <div className="p-3.5">
              <div className="font-heading text-sm font-bold uppercase">{p.nome}</div>
              <div className="font-condensed text-[11px] text-primary uppercase tracking-wider mt-0.5">{p.rel}</div>
              <div className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{p.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ====== TAB 2 — ESTRADA PARA A GLÓRIA ====== */
const TabEstrada = () => (
  <div>
    <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">Conquistas</div>
    <h2 className="font-heading text-3xl font-black uppercase border-l-4 border-primary pl-3.5 mb-8">ESTRADA PARA A GLÓRIA</h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-9">
      <div className="bg-card/60 border border-border rounded-lg p-6">
        <div className="flex gap-2.5 flex-wrap mb-5">
          {["🏆 Bicampeão UFC", "🥇 P4P #1", "🏅 Campeão Sambo Mundial"].map((badge) => (
            <span key={badge} className="bg-gold/15 border border-gold/35 rounded-lg px-4 py-2.5 font-condensed text-sm text-gold font-semibold uppercase tracking-wider">
              {badge}
            </span>
          ))}
        </div>
        <div className="flex gap-3 mt-5">
          {[{ l: "Primeiro Título", v: "2022" }, { l: "Defesas", v: "4" }, { l: "Títulos UFC", v: "2 🏆" }].map((t) => (
            <div key={t.l} className="flex-1 bg-primary/10 border border-primary/20 rounded-lg p-3.5 text-center">
              <div className="font-condensed text-[9px] text-primary uppercase tracking-wider">{t.l}</div>
              <div className="font-heading text-2xl font-black mt-0.5">{t.v}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#151010] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center min-h-[200px]">
        <span className="text-4xl opacity-25">📸</span>
        <span className="font-condensed text-xs text-muted-foreground uppercase tracking-widest mt-2">Foto com Cinturões</span>
      </div>
    </div>

    {/* Como conquistou */}
    <div className="bg-card/60 border border-border rounded-lg p-6 mb-6">
      <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">A Conquista</div>
      <h3 className="font-heading text-xl font-black uppercase border-l-4 border-primary pl-3.5 mb-4">Como Conquistou o Título</h3>
      <p className="text-[15px] text-txt-secondary leading-relaxed">
        No <strong className="text-foreground">UFC 280</strong>, em outubro de 2022, Islam enfrentou o então campeão interino <strong className="text-foreground">Charles Oliveira</strong> pela faixa vaga do peso-leve. Utilizando sua maestria em grappling, Islam aplicou um triângulo de mão no segundo round, finalizando Oliveira aos 3m16s e tornando-se o novo campeão peso-leve do UFC — cumprindo um sonho que levou anos de sacrifício para alcançar.
      </p>
    </div>

    {/* Defenses */}
    <div className="bg-card/60 border border-border rounded-lg p-6">
      <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">Defesas de Título</div>
      <h3 className="font-heading text-xl font-black uppercase border-l-4 border-primary pl-3.5 mb-5">Cada Capítulo</h3>
      {[
        { num: "1ª", opp: "Alexander Volkanovski", event: "UFC 284 · 11.02.2023", method: "✓ Decisão Unânime", loc: "Perth, Austrália" },
        { num: "2ª", opp: "Alexander Volkanovski", event: "UFC 294 · 21.10.2023", method: "✓ KO — Round 1, 3:06", loc: "Abu Dhabi" },
        { num: "3ª", opp: "Dustin Poirier", event: "UFC 302 · 01.06.2024", method: "✓ Submissão (Triângulo de Mão) — Round 5, 2:42", loc: "Nova York" },
        { num: "4ª", opp: "Renato Moicano", event: "UFC 311 · 18.01.2025", method: "✓ Submissão (Triângulo de Mão) — Round 1, 4:05", loc: "Los Angeles" },
      ].map((d) => (
        <div key={d.num} className="flex gap-4 items-center py-4 border-b border-border/40 last:border-0">
          <span className="font-heading text-2xl font-black text-gold w-9 text-center shrink-0">{d.num}</span>
          <div className="flex-1">
            <div className="font-heading text-lg font-bold uppercase">{d.opp}</div>
            <div className="font-condensed text-sm text-muted-foreground mt-0.5">{d.event}</div>
            <div className="font-condensed text-[11px] text-primary uppercase tracking-wider mt-0.5">{d.method}</div>
          </div>
          <div className="font-condensed text-[11px] text-muted-foreground text-right shrink-0">{d.loc}</div>
        </div>
      ))}
    </div>
  </div>
);

/* ====== TAB 3 — ATUALMENTE ====== */
const TabAtualmente = () => (
  <div>
    <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">Status Atual</div>
    <h2 className="font-heading text-3xl font-black uppercase border-l-4 border-primary pl-3.5 mb-8">ATUALMENTE</h2>

    <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6">
      <div>
        <div className="bg-gradient-to-br from-gold to-[#f0d060] rounded-xl p-5 flex items-center gap-4 mb-5">
          <span className="text-4xl">🏆</span>
          <div>
            <div className="font-condensed text-[11px] text-black/50 uppercase tracking-widest font-bold">Ranking Pound for Pound – UFC</div>
            <div className="font-heading text-3xl font-black text-black leading-tight">#1 do Mundo</div>
          </div>
        </div>

        <div className="bg-card/60 border border-border rounded-lg p-6 mb-5">
          <DataRow label="Status" value="● Ativo" valueColor="text-green-fight" />
          <DataRow label="Título Atual" value="Campeão Peso Meio-Médio" />
          <DataRow label="Divisão" value="Welterweight (170 lbs)" />
          <DataRow label="Equipe" value="AKA – San Jose" />
          <DataRow label="Sequência" value="16 vitórias consecutivas" valueColor="text-gold" />
          <DataRow label="Títulos UFC" value="Bicampeão (Leve + Meio-Médio)" />
        </div>

        <div className="bg-primary/5 border border-primary/25 rounded-lg p-6 text-center">
          <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-2">⚔️ Próxima Luta</div>
          <div className="font-condensed text-base text-muted-foreground">Informação não disponível ainda.<br/>Acompanhe os anúncios oficiais do UFC.</div>
        </div>
      </div>

      <div className="bg-card/60 border border-border rounded-lg p-6">
        <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">Fora do Octógono</div>
        <h3 className="font-heading text-xl font-black uppercase mb-4">Curiosidades</h3>
        {[
          { q: "Quando começou a treinar?", a: "Aos 10 anos de idade, apenas para autodefesa e para ser forte." },
          { q: "Títulos fora do UFC", a: "Campeão mundial e europeu de Combat Sambo. Quatro vezes campeão russo." },
          { q: "Herói pessoal", a: "Muslim Amiraslanov." },
          { q: "Educação", a: "Universidade Estadual do Daguestão — Faculdade de Atletismo." },
          { q: "Técnica favorita de grappling", a: "Twister." },
          { q: "Técnica favorita de striking", a: "Jab." },
        ].map((c) => (
          <div key={c.q} className="py-3.5 border-b border-border/40 last:border-0">
            <div className="font-condensed text-sm text-primary uppercase tracking-wider mb-1">{c.q}</div>
            <div className="text-sm text-txt-secondary">{c.a}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ====== TAB 4 — CARREIRA NO UFC (with grid fight history) ====== */

const fightHistory = [
  // Row 1
  [
    { res: "W", opp: "Della Maddalena", method: "DEC", event: "UFC 329", date: "Nov 2025", round: "5", time: "25:00" },
    { res: "W", opp: "Moicano", method: "SUB", event: "UFC 311", date: "Jan 2025", round: "1", time: "4:05" },
    { res: "W", opp: "Poirier", method: "SUB", event: "UFC 302", date: "Jun 2024", round: "5", time: "2:42" },
    { res: "W", opp: "Volkanovski", method: "KO", event: "UFC 294", date: "Out 2023", round: "1", time: "3:06" },
    { res: "W", opp: "Volkanovski", method: "DEC", event: "UFC 284", date: "Fev 2023", round: "5", time: "25:00" },
  ],
  // Row 2
  [
    { res: "W", opp: "Oliveira", method: "SUB", event: "UFC 280", date: "Out 2022", round: "2", time: "3:16" },
    { res: "W", opp: "Green", method: "TKO", event: "UFC Vegas 49", date: "Fev 2022", round: "1", time: "3:23" },
    { res: "W", opp: "Hooker", method: "SUB", event: "UFC 267", date: "Out 2021", round: "1", time: "2:25" },
    { res: "W", opp: "Moises", method: "SUB", event: "UFC Vegas 31", date: "Jul 2021", round: "4", time: "2:38" },
    { res: "W", opp: "Dober", method: "SUB", event: "UFC 259", date: "Mar 2021", round: "3", time: "1:46" },
  ],
  // Row 3
  [
    { res: "W", opp: "Ramos", method: "DEC", event: "UFC Fight Night", date: "Nov 2019", round: "3", time: "15:00" },
    { res: "W", opp: "Tsarukyan", method: "DEC", event: "UFC Fight Night", date: "Abr 2019", round: "3", time: "15:00" },
    { res: "W", opp: "Johnson", method: "SUB", event: "UFC Fight Night", date: "Nov 2018", round: "2", time: "4:34" },
    { res: "W", opp: "Tibau", method: "KO", event: "UFC Fight Night", date: "Set 2018", round: "1", time: "0:57" },
    { res: "W", opp: "Lentz", method: "DEC", event: "UFC Fight Night", date: "Abr 2018", round: "3", time: "15:00" },
  ],
  // Row 4 (includes loss)
  [
    { res: "W", opp: "Wade", method: "DEC", event: "UFC Fight Night", date: "Jun 2016", round: "3", time: "15:00" },
    { res: "L", opp: "Martins", method: "KO", event: "UFC 192", date: "Out 2015", round: "1", time: "1:30" },
    { res: "W", opp: "Kuntz", method: "SUB", event: "UFC 187", date: "Mai 2015", round: "2", time: "2:38" },
  ],
];

const FightItem = ({ fight, showInfo, onToggle }: { fight: typeof fightHistory[0][0]; showInfo: boolean; onToggle: () => void }) => {
  const isLoss = fight.res === "L";
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      {/* Photo circle */}
      <div className={`w-[72px] h-[72px] rounded-full bg-[#151010] border-2 ${isLoss ? 'border-red-light/40' : 'border-border'} flex items-center justify-center`}>
        <span className="text-2xl opacity-20">👤</span>
      </div>
      {/* Method badge */}
      <span className={`font-condensed text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
        isLoss
          ? 'bg-red-light/15 text-red-light border border-red-light/30'
          : 'bg-green-fight/15 text-green-fight border border-green-fight/30'
      }`}>
        {fight.method}
      </span>
      {/* Name */}
      <div className="font-condensed text-[11px] text-txt-secondary font-semibold uppercase tracking-tight leading-tight max-w-[80px]">
        <span className={isLoss ? 'text-red-light' : 'text-primary'}>{fight.res} </span>
        {fight.opp}
      </div>
      {/* Info button */}
      <button
        onClick={onToggle}
        className={`font-condensed text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded transition-colors ${
          showInfo
            ? 'bg-primary text-white'
            : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50'
        }`}
      >
        Info
      </button>
      {/* Info panel */}
      {showInfo && (
        <div className="bg-card border border-border rounded-lg p-2.5 text-left w-[140px] mt-1 animate-fade-in">
          <div className="font-condensed text-[10px] text-primary uppercase tracking-wider">{fight.event}</div>
          <div className="font-condensed text-[10px] text-muted-foreground mt-0.5">{fight.date}</div>
          <div className="font-condensed text-[10px] text-foreground mt-1">
            Round {fight.round} · {fight.time}
          </div>
          <div className="font-condensed text-[10px] text-foreground mt-0.5">
            Método: {fight.method}
          </div>
        </div>
      )}
    </div>
  );
};

const TabCarreira = () => {
  const [openInfo, setOpenInfo] = useState<string | null>(null);

  return (
    <div>
      <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">Estatísticas & Histórico</div>
      <h2 className="font-heading text-3xl font-black uppercase border-l-4 border-primary pl-3.5 mb-8">CARREIRA NO UFC</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-9">
        {/* Record */}
        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-sm font-bold uppercase text-primary tracking-wider mb-4 pb-2.5 border-b border-border">Cartel Oficial</h3>
          <div className="flex gap-0 mb-5">
            {[{ n: 28, l: "Vitórias", c: "text-green-fight" }, { n: 1, l: "Derrota", c: "text-red-light" }, { n: 13, l: "Finalizações", c: "text-gold" }].map((item) => (
              <div key={item.l} className="flex-1 text-center border-r border-border last:border-0">
                <div className={`font-heading text-5xl font-black leading-none ${item.c}`}>{item.n}</div>
                <div className="font-condensed text-[10px] text-primary uppercase tracking-wider mt-1">{item.l}</div>
              </div>
            ))}
          </div>
          {[{ l: "Finalizações", w: 46, n: 13, c: "bg-gold" }, { l: "KO/TKO", w: 18, n: 5, c: "bg-primary" }, { l: "Decisões", w: 36, n: 10, c: "bg-blue-fight" }].map((b) => (
            <div key={b.l} className="flex items-center gap-2.5 mb-1.5">
              <span className="font-condensed text-[11px] text-primary w-24 shrink-0">{b.l}</span>
              <div className="flex-1 h-1.5 bg-[#1f1f1f] rounded-full overflow-hidden"><div className={`h-full rounded-full ${b.c}`} style={{ width: `${b.w}%` }} /></div>
              <span className="font-condensed text-xs text-txt-secondary font-semibold w-6 text-right shrink-0">{b.n}</span>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="bg-card/60 border border-border rounded-lg p-6">
          <h3 className="font-heading text-sm font-bold uppercase text-primary tracking-wider mb-4 pb-2.5 border-b border-border">Conquistas</h3>
          {["Bicampeão UFC (Peso Leve + Meio-Médio)", "4 defesas de título (recorde do Peso Leve)", "16 vitórias consecutivas (marca de Anderson Silva)", "11º campeão de duas divisões na história do UFC", "11 vitórias no 1º round", "Campeão Mundial de Combat Sambo (2016)", "Performance da Noite (múltiplas vezes)"].map((a) => (
            <div key={a} className="font-condensed text-sm text-txt-secondary py-1.5 border-b border-border/40 last:border-0 flex items-start gap-2">
              <span className="text-primary text-[7px] mt-1.5 shrink-0">▸</span>{a}
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-card/60 border border-border rounded-lg p-6 mb-9">
        <h3 className="font-heading text-sm font-bold uppercase text-primary tracking-wider mb-5">Estatísticas Detalhadas</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mb-6">
          {[
            { v: "58%", l: "Precisão Striking", c: "text-gold" },
            { v: "56%", l: "Precisão Quedas", c: "text-gold" },
            { v: "2.45", l: "Golpes Sig./Min", c: "text-foreground" },
            { v: "91%", l: "Defesa Quedas", c: "text-foreground" },
            { v: "62%", l: "Defesa Striking", c: "text-foreground" },
            { v: "11:01", l: "Tempo Médio", c: "text-foreground" },
          ].map((s) => (
            <div key={s.l} className="bg-card border border-border rounded-lg p-4 text-center">
              <div className={`font-heading text-2xl font-black leading-none ${s.c}`}>{s.v}</div>
              <div className="font-condensed text-[10px] text-primary uppercase tracking-wider mt-1">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <BarStat label="Precisão de Striking" value="58%" pct={58} />
            <BarStat label="Precisão de Quedas" value="56%" pct={56} />
          </div>
          <div>
            <div className="font-condensed text-[11px] text-primary uppercase tracking-wider mb-2.5">Vitórias por Método</div>
            <div className="flex gap-4">
              {[{ v: "46%", l: "Finalização", c: "text-gold" }, { v: "36%", l: "Decisão", c: "text-blue-fight" }, { v: "18%", l: "KO/TKO", c: "text-primary" }].map((m) => (
                <div key={m.l} className="flex-1 text-center">
                  <div className={`font-heading text-xl font-black ${m.c}`}>{m.v}</div>
                  <div className="font-condensed text-[10px] text-muted-foreground uppercase tracking-wide mt-0.5">{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fight History - Grid format */}
      <div>
        <div className="font-condensed text-[11px] text-primary uppercase tracking-widest mb-1">Registro Completo</div>
        <h3 className="font-heading text-3xl font-black uppercase border-l-4 border-primary pl-3.5 mb-7">HISTÓRICO DE LUTAS</h3>

        {/* Header card */}
        <div className="bg-card/60 border border-border rounded-xl p-5 mb-7 grid grid-cols-[auto_1fr_auto] gap-6 items-center">
          <div>
            <div className="font-heading text-sm font-normal uppercase text-txt-secondary tracking-wider">Islam</div>
            <div className="font-heading text-3xl font-black uppercase leading-none">Makhachev</div>
            <div className="font-condensed text-sm text-muted-foreground mt-1">
              🇷🇺 UFC Career <span className="inline-block font-heading text-sm font-bold text-gold bg-gold/10 border border-gold/30 rounded px-2 py-0.5 ml-1.5">28-1-0</span>
            </div>
          </div>
          <div className="text-center">
            <div className="font-condensed text-[9px] text-muted-foreground uppercase tracking-widest mb-1.5">Throughout Career</div>
            <div className="flex gap-5 justify-center">
              {[{ n: "28", l: "Wins" }, { n: "5", l: "KO" }, { n: "13", l: "Sub" }, { n: "10", l: "Dec" }].map((s) => (
                <div key={s.l}>
                  <div className="font-heading text-xl font-black leading-none">{s.n}</div>
                  <div className="font-condensed text-[9px] text-muted-foreground uppercase tracking-wider mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="w-[80px] h-[80px] bg-[#151010] rounded-lg flex items-center justify-center">
            <span className="text-3xl opacity-20">📸</span>
          </div>
        </div>

        {/* Fight grid rows */}
        {fightHistory.map((row, rowIdx) => (
          <div key={rowIdx} className={`grid grid-cols-3 sm:grid-cols-5 gap-3 py-5 ${rowIdx === 0 ? 'border-t' : ''} border-b border-border/40`}>
            {row.map((fight, fightIdx) => {
              const key = `${rowIdx}-${fightIdx}`;
              return (
                <FightItem
                  key={key}
                  fight={fight}
                  showInfo={openInfo === key}
                  onToggle={() => setOpenInfo(openInfo === key ? null : key)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default IslamProfile;
