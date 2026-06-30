import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Minus, Plus, ArrowLeft, Check } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProdutoCard from "../components/ProdutoCard";
import produtos from "../data/produtos";
import { useCart } from "../context/CartContext";

export default function DetalheProduto() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { adicionarItem } = useCart();
  const [quantidade, setQuantidade] = useState(1);
  const [adicionado, setAdicionado] = useState(false);

  const produto = produtos.find((p) => p.id === id);
  const relacionados = produtos
    .filter((p) => p.id !== id)
    .slice(0, 3);

  if (!produto) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <h1 className="font-display text-3xl text-noite">
            Aroma não encontrado
          </h1>
          <p className="mt-2 text-noite/70">
            O produto que você procura não existe ou foi removido.
          </p>
          <Link
            to="/catalogo"
            className="mt-6 rounded-full bg-vinho px-6 py-3 font-semibold text-cera-100 hover:bg-musgo"
          >
            Voltar ao catálogo
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  function handleAdicionar() {
    adicionarItem(produto!, quantidade);
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2000);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-1.5 text-sm font-semibold text-musgo hover:text-vinho cursor-pointer"
          >
            <ArrowLeft size={18} />
            Voltar
          </button>

          <div className="grid gap-10 md:grid-cols-2">
            <div className="selo-cera overflow-hidden rounded-3xl shadow-xl">
              <img
                src={`${import.meta.env.BASE_URL}${produto.imagem}`}
                alt={produto.nome}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <span className="inline-block rounded-full bg-salvia/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-musgo">
                {produto.categoria}
              </span>

              <h1 className="font-display text-5xl font-semibold text-noite mt-3">
                {produto.nome}
              </h1>

              <p className="mt-4 text-lg leading-relaxed text-noite/75">
                {produto.descricao}
              </p>

              <p className="mt-2 text-sm text-noite/50">
                Vela em cera vegetal, pavio de madeira — {produto.ml}ml
              </p>

              <p className="font-display text-4xl font-semibold text-musgo mt-6">
                R$ {produto.preco.toFixed(2).replace(".", ",")}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex items-center rounded-full border-2 border-musgo">
                  <button
                    onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
                    aria-label="Diminuir quantidade"
                    className="p-3 text-musgo hover:text-vinho cursor-pointer"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-10 text-center font-semibold text-noite">
                    {quantidade}
                  </span>
                  <button
                    onClick={() => setQuantidade((q) => q + 1)}
                    aria-label="Aumentar quantidade"
                    className="p-3 text-musgo hover:text-vinho cursor-pointer"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <button
                  onClick={handleAdicionar}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-vinho px-8 py-3.5 font-semibold text-cera-100 transition-colors hover:bg-musgo cursor-pointer min-w-[180px]"
                >
                  {adicionado ? (
                    <>
                      <Check size={18} /> Adicionado!
                    </>
                  ) : (
                    "Adicionar ao carrinho"
                  )}
                </button>
              </div>

              <Link
                to="/carrinho"
                className="mt-4 inline-block text-sm font-semibold text-musgo underline-offset-4 hover:underline"
              >
                Ir para o carrinho →
              </Link>
            </div>
          </div>
        </div>

        {/* Relacionados */}
        <section className="bg-salvia/15 py-16">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <h2 className="font-display text-3xl text-noite mb-8 text-center">
              Você também pode gostar
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((p) => (
                <ProdutoCard key={p.id} produto={p} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
