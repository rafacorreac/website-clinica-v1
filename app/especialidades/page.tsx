"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { SPECIALTIES } from "@/lib/specialties";
import { DOCTORS } from "@/lib/doctors";
import { ArrowRight, Calendar } from "lucide-react";

export default function EspecialidadesPage() {
  const [activeSlug, setActiveSlug] = useState(SPECIALTIES[0].slug);
  const activeSpecialty = SPECIALTIES.find((s) => s.slug === activeSlug)!;
  const specialtyDoctors = DOCTORS.filter((d) =>
    d.specialties.includes(activeSlug)
  );

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-16">
        {/* Page header */}
        <div className="bg-primary-light py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Clínica Vita
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">
              Especialidades Médicas
            </h1>
            <p className="mt-3 text-muted-foreground max-w-xl">
              Selecione uma especialidade para conhecer os tratamentos disponíveis, condições atendidas e nossa equipe de especialistas.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {/* Mobile: tab buttons */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {SPECIALTIES.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.slug}
                  onClick={() => setActiveSlug(s.slug)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors shrink-0 ${
                    activeSlug === s.slug
                      ? "bg-primary text-primary-foreground"
                      : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {s.name}
                </button>
              );
            })}
          </div>

          <div className="flex gap-10">
            {/* Desktop: sidebar */}
            <aside className="hidden lg:block w-64 shrink-0">
              <nav className="sticky top-24 space-y-1">
                {SPECIALTIES.map((s) => {
                  const Icon = s.icon;
                  const isActive = activeSlug === s.slug;
                  return (
                    <button
                      key={s.slug}
                      onClick={() => setActiveSlug(s.slug)}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        isActive
                          ? "border-l-2 border-primary bg-primary-light text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      {s.name}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Specialty header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light shrink-0">
                      <activeSpecialty.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{activeSpecialty.name}</h2>
                      <p className="text-sm text-muted-foreground">{activeSpecialty.shortDescription}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {activeSpecialty.longDescription}
                  </p>

                  {/* Conditions */}
                  <div className="mb-8">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-3">
                      Condições Tratadas
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {activeSpecialty.conditions.map((c) => (
                        <span
                          key={c}
                          className="rounded-full bg-primary-light text-primary text-sm font-medium px-4 py-1.5"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Doctors */}
                  {specialtyDoctors.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
                        Especialistas
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {specialtyDoctors.map((doctor) => (
                          <div
                            key={doctor.slug}
                            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4"
                          >
                            <div className="relative h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-muted">
                              <Image
                                src={doctor.photo}
                                alt={doctor.name}
                                fill
                                className="object-cover"
                                sizes="64px"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-foreground text-sm truncate">{doctor.name}</p>
                              <p className="text-xs text-muted-foreground mb-2">{doctor.crm}</p>
                              <a
                                href={`https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta com ${doctor.name}.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
                              >
                                <Calendar className="h-3 w-3" />
                                Agendar
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CTA */}
                  <div className="rounded-2xl bg-primary-light p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-foreground">Pronto para cuidar da sua saúde?</h3>
                      <p className="text-sm text-muted-foreground mt-1">Agende uma consulta de {activeSpecialty.name} agora mesmo.</p>
                    </div>
                    <div className="flex gap-3 shrink-0">
                      <a
                        href={`https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta de ${activeSpecialty.name}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-dark transition-colors"
                      >
                        <Calendar className="h-4 w-4" />
                        Agendar Consulta
                      </a>
                      <Link
                        href={`/especialidades/${activeSlug}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                      >
                        Ver detalhes
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
