import { ReactNode } from "react";

interface SectionTitleProps {
  eyebrow?: string;
  children: ReactNode;
  gradient?: boolean;
  className?: string;
}

const SectionTitle = ({ eyebrow, children, gradient = false, className = "" }: SectionTitleProps) => (
  <div className={`text-center mb-12 ${className}`}>
    {eyebrow && (
      <div className="font-condensed text-[11px] font-bold uppercase tracking-[2.5px] text-primary mb-2">
        {eyebrow}
      </div>
    )}
    <h1
      className={`font-heading text-[clamp(28px,5vw,48px)] font-black uppercase ${
        gradient ? "section-title-gradient" : "text-foreground"
      }`}
    >
      {children}
    </h1>
  </div>
);

export default SectionTitle;
