import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Sobre() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-b from-salvia/20 to-cera px-6 py-16 text-center md:px-10">
          <span className="font-script text-2xl text-vinho">a nossa história</span>
          <h1 className="font-display text-6xl font-semibold text-noite">
            Lumma
          </h1>
          <p className="font-display mx-auto mt-3 max-w-2xl text-2xl italic text-musgo">
            Crio velas que acalmam, aquecem e transformam ambientes em
            refúgios.
          </p>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-12 md:px-10">
          <p className="text-lg leading-relaxed text-noite/80">
            A Lumma nasceu do desejo de transformar pequenos momentos em
            experiências de conforto e calma. Tudo começou com o amor pelo
            artesanato — e um certo espanto ao descobrir o preço das velas
            prontas, que virou a pergunta: será que eu consigo fazer a minha
            própria?
          </p>
          <p className="mt-5 text-lg leading-relaxed text-noite/80">
            A partir daí, veio a busca por aromas que trouxessem paz e
            acolhimento ao dia a dia, e mais concentração no trabalho. Pouco a
            pouco, familiares e amigos se encantaram, e assim a marca foi
            ganhando forma.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-noite/80">
            Com a ajuda de quem entende de design, a identidade visual da
            Lumma nasceu junto — e o amor por criar conteúdo se tornou parte
            da jornada de construir e estudar essa marca, etapa por etapa.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-noite/80">
            Hoje, cada vela é produzida artesanalmente, com carinho, cuidado e
            intenção.
          </p>
        </section>

        <section className="bg-salvia/15 px-6 py-14 md:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-noite">
              O que aumenta o brilho da Lumma
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-noite/80">
              Trabalhamos com ceras vegetais, pavio de madeira, fragrâncias
              selecionadas e um design pensado para transmitir aconchego e
              elegância. Cada vela carrega uma história, uma intenção e uma
              sensação.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
