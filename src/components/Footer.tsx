import { Link } from "react-router-dom";
import { AtSign, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-musgo text-cera-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3 md:px-10">
        <div>
          <span className="font-script text-3xl text-cera-100">Lumma</span>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cera-100/80">
            Velas aromáticas artesanais feitas com cera vegetal e pavio de
            madeira, para transformar pequenos momentos em refúgios de calma.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xl mb-3">Navegação</h3>
          <ul className="space-y-2 text-sm text-cera-100/80">
            <li>
              <Link to="/catalogo" className="hover:text-cera-100">
                Catálogo
              </Link>
            </li>
            <li>
              <Link to="/sobre" className="hover:text-cera-100">
                Sobre
              </Link>
            </li>
            <li>
              <Link to="/contato" className="hover:text-cera-100">
                Contato
              </Link>
            </li>
            <li>
              <Link to="/privacidade" className="hover:text-cera-100">
                Política de Privacidade
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl mb-3">Fale com a Lumma</h3>
          <div className="flex items-center gap-2 text-sm text-cera-100/80 mb-2">
            <MessageCircle size={18} />
            <a
              href="https://wa.me/5534988302496"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cera-100"
            >
              (34) 98830-2496
            </a>
          </div>
          <div className="flex items-center gap-2 text-sm text-cera-100/80">
            <AtSign size={18} />
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cera-100"
            >
              @lumma
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-cera-100/15 py-5 text-center text-xs text-cera-100/60">
        © {new Date().getFullYear()} Lumma — Velas Artesanais. Todos os
        direitos reservados.
      </div>
    </footer>
  );
}
