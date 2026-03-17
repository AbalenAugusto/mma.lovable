import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import { DATA } from "@/data/mmaData";

const ArtesMarciais = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container mx-auto px-6 py-16">
      <SectionTitle gradient>Artes Marciais</SectionTitle>
      <p className="max-w-[700px] mx-auto text-center text-txt-secondary leading-relaxed mb-16">
        As disciplinas que formam o MMA moderno. Cada arte traz uma abordagem única ao combate — do striking ao grappling.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {DATA.artes.map((arte) => (
          <Link
            key={arte.id}
            to={`/artes-marciais/${arte.id}`}
            className="bg-card/60 border border-border rounded-lg p-7 transition-all duration-300 hover:border-primary hover:-translate-y-1.5 hover:bg-primary/5 group"
          >
            <span className="text-3xl block mb-1.5">{arte.icon}</span>
            <span className="text-2xl block mb-3">{arte.icon}</span>
            <h3 className="font-heading text-xl font-bold mb-1.5">{arte.nome}</h3>
            <div className="font-condensed text-sm text-primary uppercase tracking-wide mb-3">{arte.pais}</div>
            <p className="text-sm text-txt-secondary leading-relaxed mb-4">{arte.desc}</p>
            <div className="flex gap-1.5 flex-wrap">
              {arte.tags.map((tag) => (
                <span key={tag} className="font-condensed text-[11px] font-bold uppercase px-2 py-0.5 border border-border rounded text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
    <Footer />
  </div>
);

export default ArtesMarciais;
