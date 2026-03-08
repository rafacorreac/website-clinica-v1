"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const HOURS = [
  { day: "Segunda a Sexta", hours: "7h às 19h" },
  { day: "Sábado", hours: "8h às 13h" },
  { day: "Domingo e Feriados", hours: "Fechado" },
];

export function Localizacao() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="contato" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Como nos encontrar
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">
            Localização e Horários
          </h2>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
        >
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Endereço</h3>
                  <p className="text-sm text-muted-foreground">
                    Av. Paulista, 1578, 8º andar<br />
                    Bela Vista, São Paulo — SP<br />
                    CEP 01310-200
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Av.+Paulista,+1578,+São+Paulo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
                  >
                    Ver no Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Telefone / WhatsApp</h3>
                  <a href="tel:+551133334444" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    (11) 3333-4444
                  </a>
                  <br />
                  <a
                    href="https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta na Clínica Vita."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    (11) 99988-7766 (WhatsApp)
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light shrink-0">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div className="w-full">
                  <h3 className="font-semibold text-foreground mb-3">Horário de Atendimento</h3>
                  <div className="space-y-2">
                    {HOURS.map((h) => (
                      <div key={h.day} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{h.day}</span>
                        <span className={`font-medium ${h.hours === "Fechado" ? "text-muted-foreground" : "text-foreground"}`}>
                          {h.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta na Clínica Vita."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" />
              Agendar via WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl overflow-hidden border border-border h-80 lg:h-full min-h-[400px] shadow-sm"
          >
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
