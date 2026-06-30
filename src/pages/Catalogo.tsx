import { useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProdutoCard from "../components/ProdutoCard";
import produtos, { categorias } from "../data/produtos";

export default function Catalogo() {
  const [termoBusca, setTermoBusca] = useState("");
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>("Todos");

  const produtosFiltrados = useMemo(() => {
    const termo = termoBusca.toLowerCase().trim();
    return produtos.filter((produto) => {
      const correspondeCategoria =
        categoriaAtiva === "Todos" || produto.categoria === categoriaAtiva;
      const correspondeBusca =
        termo === "" ||
        produto.nome.toLowerCase().includes(termo) ||
        produto.descricao.toLowerCase().includes(termo) ||
        produto.categoria.toLowerCase().includes(termo);
      return correspondeCategoria && correspondeBusca;
    });
  }, [termoBusca, categoriaAtiva]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        mostrarBusca
        termoBusca={termoBusca}
        onBuscaChange={setTermoBusca}
      />

      <main className="flex-1 bg-salvia/15">
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-10">
          <div className="mb-8 text-center">
            <span className="font-script text-2xl text-vinho">
              nosso catálogo
            </span>
            <h1 className="font-display text-4xl text-noite">
              Todos os aromas
            </h1>
          </div>

          {/* Busca mobile (no header ela só aparece em md+) */}
          <div className="mb-6 md:hidden">
            <label htmlFor="busca-mobile" className="sr-only">
              Pesquisar aroma
            </label>
            <input
              id="busca-mobile"
              type="text"
              value={termoBusca}
              onChange={(e) => setTermoBusca(e.target.value)}
              placeholder="Pesquisar aroma..."
              className="w-full rounded-full border-2 border-musgo bg-cera-100 px-4 py-2.5 text-sm text-noite outline-none placeholder:text-noite/50 focus:border-vinho"
            />
          </div>

          {/* Filtro por categoria */}
          <div
            className="mb-10 flex flex-wrap justify-center gap-3"
            role="group"
            aria-label="Filtrar por categoria"
          >
            {["Todos", ...categorias].map((categoria) => (
              <button
                key={categoria}
                onClick={() => setCategoriaAtiva(categoria)}
                aria-pressed={categoriaAtiva === categoria}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  categoriaAtiva === categoria
                    ? "bg-vinho text-cera-100"
                    : "bg-cera-100 text-musgo hover:bg-musgo/10"
                }`}
              >
                {categoria}
              </button>
            ))}
          </div>

          {produtosFiltrados.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-noite/70">
                Nenhum aroma encontrado para "{termoBusca}".
              </p>
              <p className="mt-2 text-sm text-noite/50">
                Tente buscar por outro nome, descrição ou categoria.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {produtosFiltrados.map((produto) => (
                <ProdutoCard key={produto.id} produto={produto} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
