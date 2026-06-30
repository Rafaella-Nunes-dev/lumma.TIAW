import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import type { Produto } from "../types";
import { useCart } from "../context/CartContext";

interface ProdutoCardProps {
  produto: Produto;
}

export default function ProdutoCard({ produto }: ProdutoCardProps) {
  const { adicionarItem } = useCart();

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-cera-100 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <Link
        to={`/produto/${produto.id}`}
        className="block aspect-[2/3] overflow-hidden"
      >
        <img
          src={`${import.meta.env.BASE_URL}${produto.imagem}`}
          alt={produto.nome}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 text-center">
        <span className="selo-cera mx-auto mb-2 inline-block rounded-full bg-salvia/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-musgo">
          {produto.categoria}
        </span>

        <Link to={`/produto/${produto.id}`}>
          <h3 className="font-display text-2xl text-noite hover:text-vinho transition-colors">
            {produto.nome}
          </h3>
        </Link>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-noite/75">
          {produto.descricao}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-left">
            <p className="text-xs text-noite/50">{produto.ml}ml</p>
            <p className="font-display text-2xl font-semibold text-musgo">
              R$ {produto.preco.toFixed(2).replace(".", ",")}
            </p>
          </div>

          <button
            onClick={() => adicionarItem(produto)}
            className="flex items-center gap-1.5 rounded-full bg-vinho px-4 py-2.5 text-sm font-semibold text-cera-100 transition-colors hover:bg-musgo cursor-pointer"
            aria-label={`Adicionar ${produto.nome} ao carrinho`}
          >
            <Plus size={16} />
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}
