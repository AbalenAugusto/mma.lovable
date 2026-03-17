import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FighterCard from "@/components/FighterCard";
import SectionTitle from "@/components/SectionTitle";
import { DATA } from "@/data/mmaData";

const CampeoesAtuais = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 py-16">
        <SectionTitle gradient>Campeões Atuais</SectionTitle>

        <h2 className="font-heading text-2xl font-bold uppercase text-foreground mt-16 mb-8 border-l-[3px] border-primary pl-4">
          MASCULINO
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {DATA.campeoes_atuais.masculino.map((f) => (
            <FighterCard key={f.nome} {...f} slug={f.slug} />
          ))}
        </div>

        <h2 className="font-heading text-2xl font-bold uppercase text-foreground mt-16 mb-8 border-l-[3px] border-primary pl-4">
          FEMININO
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {DATA.campeoes_atuais.feminino.map((f) => (
            <FighterCard key={f.nome} {...f} slug={f.slug} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CampeoesAtuais;
