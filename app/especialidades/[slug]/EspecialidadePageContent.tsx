"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Calendar, ArrowRight } from "lucide-react";
import { getSpecialtyBySlug } from "@/lib/specialties";
import { DOCTORS } from "@/lib/doctors";

interface Props {
  slug: string;
}

export function EspecialidadePageContent({ slug }: Props) {
  const specialty = getSpecialtyBySlug(slug);
  if (!specialty) return null;

  const doctors = DOCTORS.filter((d) => d.specialties.includes(slug));
  const Icon = specialty.icon;

  return (
    <main className="min-h-screen bg-background pt-16">
      {/* Hero */}
      <div className="bg-primary-light py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/especialidades" className="hover:text-primary transition-colors">Especialidades</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">{specialty.name}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-5"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-lg shrink-0">
              <Icon className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">{specialty.name}</h1>
              <p className="text-muted-foreground mt-1">{specialty.shortDescription}</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
          {/* Main content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-muted-foreground leading-relaxed text-lg mb-10"
            >
              {specialty.longDescription}
            </motion.p>

            {/* Conditions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-10"
            >
              <h2 className="text-xl font-bold text-foreground mb-4">Condições Tratadas</h2>
              <div className="flex flex-wrap gap-2.5">
                {specialty.conditions.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-primary-light text-primary text-sm font-medium px-4 py-2"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Doctors */}
            {doctors.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h2 className="text-xl font-bold text-foreground mb-6">
                  Especialistas em {specialty.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {doctors.map((doctor) => (
                    <div
                      key={doctor.slug}
                      className="rounded-2xl border border-border bg-card overflow-hidden"
                    >
                      <div className="flex items-center gap-4 p-4">
                        <div className="relative h-20 w-20 shrink-0 rounded-xl overflow-hidden bg-muted">
                          <Image
                            src={doctor.photo}
                            alt={doctor.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground">{doctor.name}</p>
                          <p className="text-xs text-muted-foreground mb-1">{doctor.crm}</p>
                          <p className="text-xs text-muted-foreground line-clamp-2">{doctor.bio}</p>
                        </div>
                      </div>
                      <div className="border-t border-border px-4 py-3">
                        <a
                          href={`https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta de ${specialty.name} com ${doctor.name}.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                        >
                          <Calendar className="h-4 w-4" />
                          Agendar consulta com este médico
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar CTA */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            {/* CTA card */}
            <div className="sticky top-24 rounded-2xl bg-primary p-6 text-primary-foreground shadow-lg shadow-primary/25">
              <h3 className="text-xl font-bold mb-2">Agende sua consulta</h3>
              <p className="text-primary-foreground/80 text-sm mb-6">
                Disponibilidade rápida. Atendemos os principais convênios e particular.
              </p>
              <a
                href={`https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta de ${specialty.name}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-white text-primary py-3 font-semibold text-sm hover:bg-white/90 transition-colors"
              >
                <Calendar className="h-4 w-4" />
                Agendar via WhatsApp
              </a>
              <a
                href="tel:+551133334444"
                className="mt-3 flex items-center justify-center w-full text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
              >
                ou ligue (11) 3333-4444
              </a>
            </div>

            {/* Other specialties */}
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground text-sm mb-3">Outras Especialidades</h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/especialidades"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                    Ver todas as especialidades
                  </Link>
                </li>
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Full-width CTA */}
      <div className="bg-primary-light py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Cuide da sua saúde hoje mesmo
          </h2>
          <p className="text-muted-foreground mb-8">
            Nossa equipe está pronta para atender você. Atendemos Unimed, Bradesco Saúde, SulAmérica, Amil e muitos outros convênios.
          </p>
          <a
            href={`https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta de ${specialty.name}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary-dark transition-colors"
          >
            <Calendar className="h-5 w-5" />
            Agendar Consulta
          </a>
        </div>
      </div>
    </main>
  );
}
