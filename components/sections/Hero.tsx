"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, Users } from "lucide-react";

const STATS = [
  { value: "15+", label: "Anos de experiência" },
  { value: "8", label: "Especialidades" },
  { value: "+8.000", label: "Pacientes atendidos" },
  { value: "9", label: "Médicos especialistas" },
];

export function Hero() {
  return (
    <section className="min-h-screen bg-background pt-16 flex items-center">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 mb-6">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Clínica Médica em São Paulo
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Cuidado que você{" "}
              <span className="text-primary">merece</span>,<br />
              perto de você.
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
              Atendimento humanizado com especialistas de confiança. Da clínica geral à cardiologia, estamos aqui para cuidar da sua saúde com excelência e atenção.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta na Clínica Vita."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                <Calendar className="h-5 w-5" />
                Agendar Consulta
              </a>
              <a
                href="/corpo-clinico"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-border px-6 py-4 text-base font-semibold text-foreground transition-all hover:border-primary hover:text-primary hover:bg-primary-light"
              >
                <Users className="h-5 w-5" />
                Conheça nossa equipe
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[
                    "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=40&h=40&fit=crop&crop=face",
                    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=40&h=40&fit=crop&crop=face",
                    "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=40&h=40&fit=crop&crop=face",
                  ].map((src, i) => (
                    <div key={i} className="h-9 w-9 rounded-full border-2 border-white overflow-hidden relative">
                      <Image src={src} alt="Doctor" fill className="object-cover" />
                    </div>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">Equipe altamente qualificada</span>
              </div>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="h-4 w-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm text-muted-foreground ml-1">4.9 — 500+ avaliações</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-1 lg:order-2 relative h-72 sm:h-96 lg:h-auto lg:min-h-[580px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=900&fit=crop"
              alt="Médica sorrindo em consultório"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            {/* Floating card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Próxima disponibilidade</p>
              <p className="text-sm font-medium text-foreground">Hoje, a partir das 14h</p>
              <p className="text-xs text-muted-foreground">Agende agora pelo WhatsApp</p>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center rounded-2xl bg-primary-light p-6">
              <span className="text-3xl font-bold text-primary mb-1">{stat.value}</span>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
