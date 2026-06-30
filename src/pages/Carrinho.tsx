import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

const FRETE_GRATIS_A_PARTIR_DE = 150;
const VALOR_FRETE = 15;

export default function Carrinho() {
  const { itens, atualizarQuantidade, removerItem, totalPreco, limparCarrinho } =
    useCart();

  const frete = totalPreco === 0 || totalPreco >= FRETE_GRATIS_A_PARTIR_DE ? 0 : VALOR_FRETE;
  const totalComFrete = totalPreco + frete;

  function handleFinalizar() {
    const resumo = itens
      .map((i) => `${i.quantidade}x ${i.produto.nome}`)
      .join(", ");
    const mensagem = encodeURIComponent(
      `Olá! Gostaria de fechar meu pedido na Lumma:\n${resumo}\nTotal: R$ ${totalComFrete
        .toFixed(2)
        .replace(".", ",")}`
    );
    window.open(`https://wa.me/5534988302496?text=${mensagem}`, "_blank");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-salvia/15">
        <div className="mx-auto max-w-5xl px-6 py-12 md:px-10">
          <h1 className="font-display text-4xl text-noite mb-8 text-center">
            Seu carrinho
          </h1>

          {itens.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <ShoppingBag size={56} className="text-musgo/40 mb-4" />
              <p className="font-display text-2xl text-noite/70">
                Seu carrinho está vazio
              </p>
              <p className="mt-2 text-sm text-noite/50">
                Que tal escolher um aroma para chamar de seu?
              </p>
              <Link
                to="/catalogo"
                className="mt-6 rounded-full bg-vinho px-8 py-3.5 font-semibold text-cera-100 hover:bg-musgo"
              >
                Ver catálogo
              </Link>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-3">
              {/* Lista de itens */}
              <div className="lg:col-span-2 space-y-4">
                {itens.map(({ produto, quantidade }) => (
                  <div
                    key={produto.id}
                    className="flex items-center gap-4 rounded-2xl bg-cera-100 p-4 shadow-sm"
                  >
                    <Link
                      to={`/produto/${produto.id}`}
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-xl"
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}${produto.imagem}`}
                        alt={produto.nome}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <Link to={`/produto/${produto.id}`}>
                        <h3 className="font-display text-xl text-noite hover:text-vinho truncate">
                          {produto.nome}
                        </h3>
                      </Link>
                      <p className="text-sm text-noite/50">
                        {produto.ml}ml · R${" "}
                        {produto.preco.toFixed(2).replace(".", ",")}
                      </p>

                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center rounded-full border border-musgo/50">
                          <button
                            onClick={() =>
                              atualizarQuantidade(produto.id, quantidade - 1)
                            }
                            aria-label="Diminuir quantidade"
                            className="p-1.5 text-musgo hover:text-vinho cursor-pointer"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-7 text-center text-sm font-semibold text-noite">
                            {quantidade}
                          </span>
                          <button
                            onClick={() =>
                              atualizarQuantidade(produto.id, quantidade + 1)
                            }
                            aria-label="Aumentar quantidade"
                            className="p-1.5 text-musgo hover:text-vinho cursor-pointer"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          onClick={() => removerItem(produto.id)}
                          aria-label={`Remover ${produto.nome} do carrinho`}
                          className="text-noite/40 hover:text-vinho cursor-pointer"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    <p className="font-display text-lg font-semibold text-musgo shrink-0">
                      R${" "}
                      {(produto.preco * quantidade)
                        .toFixed(2)
                        .replace(".", ",")}
                    </p>
                  </div>
                ))}

                <button
                  onClick={limparCarrinho}
                  className="text-sm font-semibold text-noite/50 hover:text-vinho cursor-pointer"
                >
                  Limpar carrinho
                </button>
              </div>

              {/* Resumo do pedido */}
              <div className="rounded-2xl bg-cera-100 p-6 shadow-md lg:sticky lg:top-24 h-fit">
                <h2 className="font-display text-2xl text-noite mb-4">
                  Resumo do pedido
                </h2>

                <div className="space-y-2 text-sm text-noite/75">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>R$ {totalPreco.toFixed(2).replace(".", ",")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frete</span>
                    <span>
                      {frete === 0
                        ? "Grátis"
                        : `R$ ${frete.toFixed(2).replace(".", ",")}`}
                    </span>
                  </div>
                  {frete > 0 && (
                    <p className="text-xs text-musgo">
                      Faltam R${" "}
                      {(FRETE_GRATIS_A_PARTIR_DE - totalPreco)
                        .toFixed(2)
                        .replace(".", ",")}{" "}
                      para frete grátis.
                    </p>
                  )}
                </div>

                <div className="my-4 border-t border-musgo/20" />

                <div className="flex justify-between font-display text-2xl font-semibold text-noite">
                  <span>Total</span>
                  <span>
                    R$ {totalComFrete.toFixed(2).replace(".", ",")}
                  </span>
                </div>

                <button
                  onClick={handleFinalizar}
                  className="mt-6 w-full rounded-full bg-vinho py-3.5 font-semibold text-cera-100 transition-colors hover:bg-musgo cursor-pointer"
                >
                  Finalizar pedido pelo WhatsApp
                </button>

                <Link
                  to="/catalogo"
                  className="mt-3 block text-center text-sm font-semibold text-musgo hover:underline"
                >
                  Continuar comprando
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
