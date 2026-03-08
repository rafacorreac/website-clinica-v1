"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { DOCTORS } from "@/lib/doctors";
import { SPECIALTIES } from "@/lib/specialties";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function MedicosDestaque() {
  const { ref, isInView } = useScrollAnimation();
  const featured = DOCTORS.slice(0, 4);

  const getSpecialtyName = (slug: string) =>
    SPECIALTIES.find((s) => s.slug === slug)?.name ?? slug;

  return (
    <section id="medicos" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Nossa equipe
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">
              Corpo Clínico
            </h2>
            <p className="mt-2 text-muted-foreground">
              Especialistas com formação de excelência e compromisso com seu bem-estar.
            </p>
          </div>
          <Link
            href="/corpo-clinico"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors whitespace-nowrap"
          >
            Ver toda a equipe
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((doctor, i) => (
            <motion.div
              key={doctor.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg hover:shadow-primary/10 hover:border-primary/20 transition-all duration-300"
            >
              {/* Photo */}
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={doctor.photo}
                  alt={doctor.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-semibold text-foreground text-sm leading-snug">{doctor.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 mb-3">{doctor.crm}</p>

                {/* Specialty badges */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {doctor.specialties.slice(0, 2).map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-primary-light text-primary text-xs font-medium px-2.5 py-0.5"
                    >
                      {getSpecialtyName(s)}
                    </span>
                  ))}
                </div>

                <a
                  href={`https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta com ${doctor.name}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-lg border border-border py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary-light hover:text-primary"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Agendar
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
