"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { SPECIALTIES } from "@/lib/specialties";
import { MapPin, Phone, Clock, CheckCircle2, ChevronDown, ExternalLink } from "lucide-react";

const FAQ = [
  {
    question: "Vocês aceitam meu convênio?",
    answer:
      "Trabalhamos com os principais convênios do Brasil: Unimed, Bradesco Saúde, SulAmérica, Amil, Porto Seguro Saúde, Hapvida, NotreDame Intermédica, Prevent Senior, Golden Cross, Cassi e Geap. Também realizamos atendimento particular. Caso seu plano não esteja na lista, entre em contato — podemos verificar."
  },
  {
    question: "Como posso agendar uma consulta?",
    answer:
      "Você pode agendar pelo WhatsApp (11) 99988-7766, por telefone (11) 3333-4444, pelo formulário nesta página ou diretamente na recepção da clínica. Atendemos de segunda a sexta das 7h às 19h e aos sábados das 8h às 13h."
  },
  {
    question: "Preciso de encaminhamento médico para consultar um especialista?",
    answer:
      "Não é necessário encaminhamento médico para a maioria das especialidades disponíveis na Clínica Vita. Você pode agendar diretamente com o especialista de sua escolha. Alguns convênios podem exigir encaminhamento — verifique com seu plano."
  },
  {
    question: "Qual o prazo para conseguir uma consulta?",
    answer:
      "Em geral, conseguimos disponibilidade em 2 a 5 dias úteis para a maioria das especialidades. Para urgências, entre em contato pelo WhatsApp — faremos o possível para encaixá-lo o quanto antes."
  },
  {
    question: "Como devo me preparar para minha consulta?",
    answer:
      "Traga um documento de identidade com foto, sua carteirinha do convênio (se aplicável), exames anteriores relacionados ao motivo da consulta e uma lista de medicamentos em uso. Chegue com 15 minutos de antecedência para o preenchimento do cadastro."
  },
];

export default function ContatoPage() {
  const [form, setForm] = useState({
    nome: "",
    telefone: "",
    especialidade: "",
    mensagem: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-16">
        {/* Page header */}
        <div className="bg-primary-light py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Fale conosco
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">
              Agende sua Consulta
            </h1>
            <p className="mt-3 text-muted-foreground max-w-xl">
              Entre em contato por qualquer um dos canais abaixo ou preencha o formulário — respondemos em até 2 horas em horário comercial.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-xl font-bold text-foreground mb-6">Envie uma mensagem</h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-16 px-8 rounded-2xl border border-border bg-card"
                >
                  <CheckCircle2 className="h-16 w-16 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Mensagem recebida!</h3>
                  <p className="text-muted-foreground">
                    Entraremos em contato em breve pelo número informado. Para retorno imediato, use o WhatsApp.
                  </p>
                  <a
                    href="https://wa.me/5511999887766?text=Olá! Acabei de enviar um formulário no site e gostaria de agendar uma consulta."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-500 px-6 py-3 text-sm font-semibold text-white hover:bg-green-600 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Continuar pelo WhatsApp
                  </a>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                        Nome completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.nome}
                        onChange={(e) => setForm({ ...form, nome: e.target.value })}
                        placeholder="Seu nome"
                        className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.telefone}
                        onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                        placeholder="(11) 99999-0000"
                        className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                      Especialidade desejada
                    </label>
                    <select
                      value={form.especialidade}
                      onChange={(e) => setForm({ ...form, especialidade: e.target.value })}
                      className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    >
                      <option value="">Selecione uma especialidade</option>
                      {SPECIALTIES.map((s) => (
                        <option key={s.slug} value={s.name}>{s.name}</option>
                      ))}
                      <option value="Não sei / Clínica Geral">Não sei / Clínica Geral</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                      Mensagem
                    </label>
                    <textarea
                      rows={4}
                      value={form.mensagem}
                      onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                      placeholder="Descreva o motivo da consulta ou deixe uma mensagem..."
                      className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full rounded-xl bg-primary py-4 text-sm font-bold text-primary-foreground tracking-wide shadow-lg shadow-primary/25 transition-colors hover:bg-primary-dark"
                  >
                    Enviar Mensagem
                  </motion.button>

                  <p className="text-xs text-muted-foreground text-center">
                    Para atendimento imediato,{" "}
                    <a
                      href="https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-semibold hover:underline"
                    >
                      fale pelo WhatsApp
                    </a>
                    .
                  </p>
                </form>
              )}
            </div>

            {/* Info + Map */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-foreground">Como nos encontrar</h2>

              {/* Contact cards */}
              <div className="space-y-3">
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-0.5">Endereço</p>
                    <p className="text-sm text-muted-foreground">
                      Av. Paulista, 1578, 8º andar<br />
                      Bela Vista, São Paulo — SP, CEP 01310-200
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Av.+Paulista,+1578,+São+Paulo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs text-primary font-semibold hover:underline"
                    >
                      Abrir no Maps <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-0.5">Telefone / WhatsApp</p>
                    <a href="tel:+551133334444" className="text-sm text-muted-foreground block hover:text-primary">
                      (11) 3333-4444
                    </a>
                    <a
                      href="https://wa.me/5511999887766"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      (11) 99988-7766 (WhatsApp)
                    </a>
                    <div className="mt-3">
                      <a
                        href="https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-xs font-semibold text-white hover:bg-green-600 transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Iniciar conversa
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light shrink-0">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-2">Horário de Atendimento</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between gap-4"><span>Segunda a Sexta</span><span className="font-medium text-foreground">7h às 19h</span></div>
                      <div className="flex justify-between gap-4"><span>Sábado</span><span className="font-medium text-foreground">8h às 13h</span></div>
                      <div className="flex justify-between gap-4"><span>Domingo / Feriados</span><span>Fechado</span></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-border h-64 shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0972442056537!2d-46.65620512374867!3d-23.563571878779154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0x63b9ba7d7f3d2bc2!2sAv.%20Paulista%2C%201578%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-200!5e0!3m2!1spt-BR!2sbr!4v1709900000000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Clínica Vita"
                />
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-20">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Perguntas Frequentes</h2>
              <p className="mt-2 text-muted-foreground">Tire suas principais dúvidas abaixo.</p>
            </div>

            <div className="max-w-3xl mx-auto space-y-3">
              {FAQ.map((item, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-border bg-card overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold text-foreground text-sm">{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                        openFaq === i ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border px-5 py-4">
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
