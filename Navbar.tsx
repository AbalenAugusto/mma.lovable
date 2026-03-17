import { Link } from "react-router-dom";

// Map of fighter names to their profile slugs (only fighters with profile pages)
const fighterSlugs: Record<string, string> = {
  "Islam Makhachev": "islam-makhachev",
  "ISLAM MAKHACHEV": "islam-makhachev",
};

export const getFighterSlug = (name: string): string | null => {
  return fighterSlugs[name] || fighterSlugs[name.toUpperCase()] || null;
};

interface FighterLinkProps {
  name: string;
  className?: string;
  children?: React.ReactNode;
}

const FighterLink = ({ name, className = "", children }: FighterLinkProps) => {
  const slug = getFighterSlug(name);
  if (slug) {
    return (
      <Link to={`/atleta/${slug}`} className={`hover:text-primary transition-colors cursor-pointer ${className}`}>
        {children || name}
      </Link>
    );
  }
  return <span className={className}>{children || name}</span>;
};

export default FighterLink;
