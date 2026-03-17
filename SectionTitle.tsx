import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="mt-20 border-t border-border py-8 text-center">
    <p className="font-condensed text-sm uppercase tracking-widest text-muted-foreground">
      © 2026{" "}
      <Link to="/" className="text-primary hover:text-gold transition-colors">
        Muito Murro Aqui
      </Link>{" "}
      — Todos os direitos reservados
    </p>
  </footer>
);

export default Footer;
