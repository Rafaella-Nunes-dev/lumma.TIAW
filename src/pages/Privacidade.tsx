import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Privacidade() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-6 py-14 md:px-10">
          <h1 className="font-display text-4xl text-noite mb-2">
            Política de Privacidade
          </h1>
          <p className="text-sm text-noite/50 mb-8">
            Última atualização: junho de 2026
          </p>

          <div className="space-y-8 text-noite/80 leading-relaxed">
            <section>
              <h2 className="font-display text-2xl text-musgo mb-2">
                1. Quais dados coletamos
              </h2>
              <p>
                Ao usar o formulário de contato deste site, coletamos apenas
                o nome, e-mail, assunto e mensagem que você decide
                compartilhar voluntariamente. Este projeto é um trabalho
                acadêmico e não envia esses dados a nenhum servidor — eles
                ficam apenas no seu navegador.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl text-musgo mb-2">
                2. Como usamos seus dados
              </h2>
              <p>
                As informações de contato, quando integradas a um sistema
                real, seriam usadas exclusivamente para responder dúvidas,
                pedidos personalizados, parcerias ou sugestões enviadas por
                você.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl text-musgo mb-2">
                3. Carrinho de compras
              </h2>
              <p>
                Os itens adicionados ao carrinho são salvos localmente no seu
                navegador (localStorage), apenas para que você não perca sua
                seleção ao navegar pelo site. Nenhuma informação de carrinho é
                compartilhada com terceiros.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl text-musgo mb-2">
                4. Cookies
              </h2>
              <p>
                Este site não utiliza cookies de rastreamento ou publicidade.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl text-musgo mb-2">
                5. Contato
              </h2>
              <p>
                Em caso de dúvidas sobre esta política, entre em contato pelo
                WhatsApp ou Instagram informados na página de Contato.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
