import { Link } from "react-router-dom";

interface FighterCardProps {
  nome: string;
  divisao: string;
  record?: string;
  p4p?: number | null;
  pais?: string;
  slug?: string;
  showChampTag?: boolean;
}

const FighterCard = ({ nome, divisao, record, p4p, pais, slug, showChampTag = true }: FighterCardProps) => {
  const content = (
    <div className="bg-card border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(220,38,38,0.3)] cursor-pointer group">
      {/* Photo placeholder */}
      <div className="w-full h-[220px] bg-[#161010] flex items-center justify-center text-6xl opacity-20 relative">
        👤
        <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-background to-transparent" />
      </div>
      {/* Info */}
      <div className="p-4">
        <div className="font-condensed text-[11px] font-bold uppercase tracking-widest text-primary mb-1.5">
          {divisao}
        </div>
        <div className="font-heading text-lg font-black uppercase leading-tight mb-2">
          {nome}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {p4p && (
            <span className="bg-gradient-to-r from-gold to-[#f0d060] text-accent-foreground font-heading text-[11px] font-bold px-2.5 py-1 rounded">
              #{p4p} P4P
            </span>
          )}
          {showChampTag && !p4p && (
            <span className="bg-primary/15 border border-primary/30 text-primary font-heading text-[11px] font-bold px-2.5 py-1 rounded">
              CAMPEÃO
            </span>
          )}
          {record && (
            <span className="text-xs text-muted-foreground font-condensed">
              {pais} {record}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  if (slug) {
    return <Link to={`/atleta/${slug}`}>{content}</Link>;
  }
  return content;
};

export default FighterCard;
