"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { DOCTORS } from "@/lib/doctors";
import { SPECIALTIES } from "@/lib/specialties";
import { Calendar, GraduationCap } from "lucide-react";

export default function CorpoClinicoPage() {
  const [activeFilter, setActiveFilter] = useState<string>("todos");

  const filteredDoctors =
    activeFilter === "todos"
      ? DOCTORS
      : DOCTORS.filter((d) => d.specialties.includes(activeFilter));

  const getSpecialtyName = (slug: string) =>
    SPECIALTIES.find((s) => s.slug === slug)?.name ?? slug;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-16">
        {/* Page header */}
        <div className="bg-primary-light py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Nossa equipe
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">
              Corpo Clínico
            </h1>
            <p className="mt-3 text-muted-foreground max-w-xl">
              Conheça nossos especialistas — médicos com formação de excelência e compromisso com o seu bem-estar.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              onClick={() => setActiveFilter("todos")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === "todos"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              Todos
            </button>
            {SPECIALTIES.map((s) => (
              <button
                key={s.slug}
                onClick={() => setActiveFilter(s.slug)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeFilter === s.slug
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          {/* Doctor grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredDoctors.map((doctor, i) => (
                <motion.div
                  key={doctor.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg hover:shadow-primary/10 hover:border-primary/20 transition-all duration-300"
                >
                  {/* Photo */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      src={doctor.photo}
                      alt={doctor.name}
                      fill
                      className="object-cover object-top transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-foreground">{doctor.name}</h2>
                    <p className="text-xs text-muted-foreground mt-0.5 mb-3 font-mono">{doctor.crm}</p>

                    {/* Specialty badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {doctor.specialties.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-primary-light text-primary text-xs font-medium px-2.5 py-0.5"
                        >
                          {getSpecialtyName(s)}
                        </span>
                      ))}
                    </div>

                    {/* Bio */}
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                      {doctor.bio}
                    </p>

                    {/* Education */}
                    <div className="mb-4 space-y-1">
                      {doctor.education.slice(0, 2).map((edu) => (
                        <div key={edu} className="flex items-start gap-2">
                          <GraduationCap className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
                          <p className="text-xs text-muted-foreground">{edu}</p>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <a
                      href={`https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta com ${doctor.name}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-dark hover:shadow-md hover:shadow-primary/25"
                    >
                      <Calendar className="h-4 w-4" />
                      Agendar Consulta
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              Nenhum médico encontrado para esta especialidade.
            </div>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
