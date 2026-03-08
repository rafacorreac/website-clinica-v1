"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SPECIALTIES } from "@/lib/specialties";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Assign a subtle accent color per specialty for visual variety
const CARD_ACCENTS = [
  "from-blue-50 to-sky-100 border-blue-200/60",
  "from-rose-50 to-pink-100 border-rose-200/60",
  "from-violet-50 to-purple-100 border-violet-200/60",
  "from-orange-50 to-amber-100 border-orange-200/60",
  "from-emerald-50 to-teal-100 border-emerald-200/60",
  "from-cyan-50 to-sky-100 border-cyan-200/60",
  "from-indigo-50 to-blue-100 border-indigo-200/60",
  "from-green-50 to-emerald-100 border-green-200/60",
];

const ICON_ACCENTS = [
  "bg-blue-500",
  "bg-rose-500",
  "bg-violet-500",
  "bg-orange-500",
  "bg-emerald-500",
  "bg-cyan-500",
  "bg-indigo-500",
  "bg-green-500",
];

export function Especialidades() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="especialidades" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            O que oferecemos
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">
            Nossas Especialidades
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Atendimento completo nas principais áreas da medicina, com profissionais experientes e dedicados ao seu bem-estar.
          </p>
        </motion.div>

        {/* Grid */}
        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {SPECIALTIES.map((specialty, i) => {
            const Icon = specialty.icon;
            const cardAccent = CARD_ACCENTS[i % CARD_ACCENTS.length];
            const iconAccent = ICON_ACCENTS[i % ICON_ACCENTS.length];

            return (
              <motion.div
                key={specialty.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Link
                  href={`/especialidades/${specialty.slug}`}
                  className={`group relative flex flex-col gap-5 rounded-3xl border bg-gradient-to-br p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${cardAccent}`}
                >
                  {/* Arrow icon — top right, appears on hover */}
                  <div className="absolute top-4 right-4 flex h-7 w-7 items-center justify-center rounded-full bg-white/0 transition-all duration-300 group-hover:bg-white/80">
                    <ArrowUpRight className="h-4 w-4 text-foreground/0 transition-all duration-300 group-hover:text-foreground/70" />
                  </div>

                  {/* Icon */}
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconAccent} shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground text-base leading-snug mb-1.5">
                      {specialty.name}
                    </h3>
                    <p className="text-xs text-foreground/60 leading-relaxed line-clamp-2">
                      {specialty.shortDescription}
                    </p>
                  </div>

                  {/* Footer pill */}
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/70 px-3 py-1 text-[11px] font-semibold text-foreground/60">
                      {specialty.conditions.length} condições
                    </span>
                    <span className="text-xs font-semibold text-foreground/50 transition-colors group-hover:text-foreground/80">
                      Ver mais →
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/especialidades"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Ver todas as especialidades
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
