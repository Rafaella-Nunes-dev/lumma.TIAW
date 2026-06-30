import { Link } from "react-router-dom";
import { Leaf, Flame, Heart } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProdutoCard from "../components/ProdutoCard";
import produtos from "../data/produtos";

export default function Home() {
  const destaques = produtos.slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-salvia/25 via-cera to-cera">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24 md:px-10">
            <div className="text-center md:text-left">
              <span className="font-script text-2xl text-vinho">
                bem-vinda à
              </span>
              <h1 className="font-display text-6xl font-semibold text-noite md:text-7xl">
                Lumma
              </h1>
              <p className="mt-4 max-w-md mx-auto md:mx-0 text-lg leading-relaxed text-noite/75">
                Velas que acalmam, aquecem e transformam ambientes em
                refúgios. Cera vegetal, pavio de madeira e aromas que
                acolhem o seu dia.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
                <Link
                  to="/catalogo"
                  className="rounded-full bg-vinho px-8 py-3.5 font-semibold text-cera-100 transition-colors hover:bg-musgo"
                >
                  Ver catálogo
                </Link>
                <Link
                  to="/sobre"
                  className="font-display text-lg text-musgo underline-offset-4 hover:underline"
                >
                  Conheça nossa história
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-sm">
              <div className="selo-cera overflow-hidden rounded-[2rem] shadow-2xl">
                <img
                  src={`${import.meta.env.BASE_URL}imagens/lavanda.jpg`}
                  alt="Vela aromática Lumma de Lavanda acesa"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Diferenciais */}
        <section className="bg-cera-100 py-14">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:grid-cols-3 md:px-10">
            <div className="text-center">
              <Leaf className="mx-auto mb-3 text-musgo" size={32} />
              <h3 className="font-display text-xl text-noite">
                Cera vegetal
              </h3>
              <p className="mt-1 text-sm text-noite/70">
                Queima limpa, livre de parafina.
              </p>
            </div>
            <div className="text-center">
              <Flame className="mx-auto mb-3 text-musgo" size={32} />
              <h3 className="font-display text-xl text-noite">
                Pavio de madeira
              </h3>
              <p className="mt-1 text-sm text-noite/70">
                Crepitar suave, como uma lareira.
              </p>
            </div>
            <div className="text-center">
              <Heart className="mx-auto mb-3 text-musgo" size={32} />
              <h3 className="font-display text-xl text-noite">
                Feito à mão
              </h3>
              <p className="mt-1 text-sm text-noite/70">
                Cada vela, produzida com cuidado e intenção.
              </p>
            </div>
          </div>
        </section>

        {/* Destaques */}
        <section className="bg-salvia/15 py-16">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="mb-10 text-center">
              <span className="font-script text-2xl text-vinho">
                os mais amados
              </span>
              <h2 className="font-display text-4xl text-noite">
                Aromas em destaque
              </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {destaques.map((produto) => (
                <ProdutoCard key={produto.id} produto={produto} />
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/catalogo"
                className="inline-block rounded-full border-2 border-musgo px-8 py-3 font-semibold text-musgo transition-colors hover:bg-musgo hover:text-cera-100"
              >
                Ver todos os aromas
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
