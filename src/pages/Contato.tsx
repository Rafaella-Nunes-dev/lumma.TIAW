import { useState, type FormEvent } from "react";
import { MessageCircle, AtSign, Clock, Check } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contato() {
  const [enviado, setEnviado] = useState(false);
  const [form, setForm] = useState({
    nome: "",
    email: "",
    assunto: "",
    mensagem: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // Projeto de estudo: sem backend real, apenas confirma visualmente o envio.
    setEnviado(true);
    setForm({ nome: "", email: "", assunto: "", mensagem: "" });
    setTimeout(() => setEnviado(false), 4000);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-salvia/15">
        <div className="mx-auto max-w-3xl px-6 py-14 md:px-10">
          <div className="text-center mb-10">
            <span className="font-script text-2xl text-vinho">
              estamos por aqui
            </span>
            <h1 className="font-display text-4xl text-noite">
              Fale Conosco
            </h1>
            <p className="mt-3 text-lg text-noite/75">
              Será um prazer atender você! Entre em contato para dúvidas,
              pedidos personalizados, parcerias ou sugestões.
            </p>
          </div>

          <div className="mb-10 rounded-2xl bg-cera-100 p-6 shadow-md">
            <h2 className="font-display text-2xl text-noite mb-4">
              Informações de contato
            </h2>
            <div className="space-y-3 text-noite/80">
              <div className="flex items-center gap-3">
                <MessageCircle size={20} className="text-musgo" />
                <a
                  href="https://wa.me/5534988302496"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-vinho"
                >
                  WhatsApp: (34) 98830-2496
                </a>
              </div>
              <div className="flex items-center gap-3">
                <AtSign size={20} className="text-musgo" />
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-vinho"
                >
                  Instagram: @lumma
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-musgo" />
                <span>Atendimento: Segunda a Sexta, das 9h às 18h</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-cera-100 p-6 shadow-md">
            <h2 className="font-display text-2xl text-noite mb-4">
              Envie uma mensagem
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="nome"
                  className="mb-1 block text-sm font-semibold text-musgo"
                >
                  Nome completo
                </label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  required
                  value={form.nome}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  className="w-full rounded-lg border-2 border-musgo/60 bg-white px-4 py-3 outline-none focus:border-vinho"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-semibold text-musgo"
                >
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="seuemail@exemplo.com"
                  className="w-full rounded-lg border-2 border-musgo/60 bg-white px-4 py-3 outline-none focus:border-vinho"
                />
              </div>

              <div>
                <label
                  htmlFor="assunto"
                  className="mb-1 block text-sm font-semibold text-musgo"
                >
                  Assunto
                </label>
                <input
                  id="assunto"
                  name="assunto"
                  type="text"
                  value={form.assunto}
                  onChange={handleChange}
                  placeholder="Sobre o que deseja falar?"
                  className="w-full rounded-lg border-2 border-musgo/60 bg-white px-4 py-3 outline-none focus:border-vinho"
                />
              </div>

              <div>
                <label
                  htmlFor="mensagem"
                  className="mb-1 block text-sm font-semibold text-musgo"
                >
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  required
                  rows={5}
                  value={form.mensagem}
                  onChange={handleChange}
                  placeholder="Escreva sua mensagem aqui..."
                  className="w-full resize-none rounded-lg border-2 border-musgo/60 bg-white px-4 py-3 outline-none focus:border-vinho"
                />
              </div>

              <button
                type="submit"
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-vinho py-3.5 font-semibold text-cera-100 transition-colors hover:bg-musgo cursor-pointer"
              >
                {enviado ? (
                  <>
                    <Check size={18} /> Mensagem enviada!
                  </>
                ) : (
                  "Enviar mensagem"
                )}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
