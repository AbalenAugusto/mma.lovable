import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";

const Sobre = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container mx-auto px-6 py-16">
      <SectionTitle gradient>Sobre Nós</SectionTitle>
      <div className="max-w-[860px] mx-auto">
        <p className="text-lg text-txt-secondary leading-relaxed mb-12 border-l-[3px] border-primary pl-5">
          Este projeto nasceu da paixão pelo UFC e pelo MMA. Nosso objetivo é criar o espaço mais completo em português
          para fãs aprenderem, descobrirem histórias e celebrarem os guerreiros do octógono.
        </p>

        <div className="mb-12">
          <h2 className="font-heading text-2xl font-bold mb-5">Nossa Missão</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: "📚", title: "Educar", desc: "Explicar como funciona o UFC: divisões, rankings, regras e o sistema de campeões." },
              { icon: "🏆", title: "Homenagear", desc: "Documentar e celebrar cada campeão — atual e histórico — com o respeito que merecem." },
              { icon: "🥋", title: "Explicar", desc: "Mostrar como cada arte marcial é aplicada no MMA e quem são seus maiores representantes." },
              { icon: "📖", title: "Preservar", desc: "Manter viva a história do esporte para que nenhum campeão ou momento seja esquecido." },
            ].map((p) => (
              <div key={p.title} className="p-5 bg-card/60 border border-border rounded-lg border-t-[3px] border-t-primary">
                <span className="text-2xl block mb-2.5">{p.icon}</span>
                <h4 className="font-heading text-base font-bold uppercase text-primary mb-1.5">{p.title}</h4>
                <p className="text-sm text-txt-secondary leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="font-heading text-2xl font-bold mb-5">O que Você Encontra Aqui</h2>
          <p className="text-txt-secondary leading-relaxed">
            Navegue pela <strong className="text-foreground">linha do tempo completa</strong> de todas as divisões — mais de 100 campeões documentados.
            Conheça os <strong className="text-foreground">perfis completos</strong> dos atletas com biografia, estatísticas e conquistas.
            Acesse os <strong className="text-foreground">rankings atualizados</strong> P4P e por divisão.
            Explore as <strong className="text-foreground">10 artes marciais</strong> que formam o MMA moderno.
          </p>
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

export default Sobre;
