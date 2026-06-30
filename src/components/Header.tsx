import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";

interface HeaderProps {
  termoBusca?: string;
  onBuscaChange?: (valor: string) => void;
  mostrarBusca?: boolean;
}

export default function Header({
  termoBusca = "",
  onBuscaChange,
  mostrarBusca = false,
}: HeaderProps) {
  const { totalItens } = useCart();
  const [menuAberto, setMenuAberto] = useState(false);

  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `font-display text-lg tracking-wide transition-colors hover:text-vinho ${
      isActive ? "text-vinho font-semibold" : "text-noite"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-cera-100/95 backdrop-blur-sm shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-10">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src={`${import.meta.env.BASE_URL}imagens/logo.png`}
            alt="Lumma"
            className="h-12 w-12 rounded-full object-cover"
          />
          <span className="font-script text-3xl text-vinho hidden sm:inline">
            Lumma
          </span>
        </Link>

        {mostrarBusca && (
          <div className="hidden flex-1 max-w-xs items-center gap-2 rounded-full border-2 border-musgo bg-salvia/90 px-4 py-2 md:flex">
            <Search size={18} className="text-cera-100 shrink-0" />
            <label htmlFor="searchBar" className="sr-only">
              Pesquisar aroma
            </label>
            <input
              id="searchBar"
              type="text"
              value={termoBusca}
              onChange={(e) => onBuscaChange?.(e.target.value)}
              placeholder="Pesquisar aroma..."
              className="w-full bg-transparent text-sm text-cera-100 placeholder:text-cera-100/80 outline-none"
            />
          </div>
        )}

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/catalogo" className={linkClasses}>
            Catálogo
          </NavLink>
          <NavLink to="/sobre" className={linkClasses}>
            Sobre
          </NavLink>
          <NavLink to="/contato" className={linkClasses}>
            Contato
          </NavLink>
          <Link
            to="/carrinho"
            className="relative flex items-center gap-1 text-noite hover:text-vinho transition-colors"
            aria-label={`Carrinho de compras, ${totalItens} ${totalItens === 1 ? "item" : "itens"}`}
          >
            <ShoppingBag size={26} strokeWidth={1.6} />
            {totalItens > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-vinho text-xs font-semibold text-cera-100">
                {totalItens}
              </span>
            )}
          </Link>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <Link
            to="/carrinho"
            className="relative text-noite"
            aria-label={`Carrinho de compras, ${totalItens} itens`}
          >
            <ShoppingBag size={26} strokeWidth={1.6} />
            {totalItens > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-vinho text-xs font-semibold text-cera-100">
                {totalItens}
              </span>
            )}
          </Link>
          <button
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuAberto((v) => !v)}
            className="text-noite"
          >
            {menuAberto ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {menuAberto && (
        <div className="border-t border-musgo/20 bg-cera-100 px-5 py-4 md:hidden">
          {mostrarBusca && (
            <div className="mb-4 flex items-center gap-2 rounded-full border-2 border-musgo bg-salvia/90 px-4 py-2">
              <Search size={18} className="text-cera-100 shrink-0" />
              <input
                type="text"
                value={termoBusca}
                onChange={(e) => onBuscaChange?.(e.target.value)}
                placeholder="Pesquisar aroma..."
                className="w-full bg-transparent text-sm text-cera-100 placeholder:text-cera-100/80 outline-none"
              />
            </div>
          )}
          <nav className="flex flex-col gap-4">
            <NavLink
              to="/catalogo"
              className={linkClasses}
              onClick={() => setMenuAberto(false)}
            >
              Catálogo
            </NavLink>
            <NavLink
              to="/sobre"
              className={linkClasses}
              onClick={() => setMenuAberto(false)}
            >
              Sobre
            </NavLink>
            <NavLink
              to="/contato"
              className={linkClasses}
              onClick={() => setMenuAberto(false)}
            >
              Contato
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
