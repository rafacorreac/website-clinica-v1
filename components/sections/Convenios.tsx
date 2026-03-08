"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { INSURANCE_PLANS } from "@/lib/insurance";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function Convenios() {
  const { ref, isInView } = useScrollAnimation();

  // Duplicate for seamless loop
  const allPlans = [...INSURANCE_PLANS, ...INSURANCE_PLANS];

  return (
    <section id="convenios" className="bg-card py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Convênios aceitos
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">
            Atendemos seu plano de saúde
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Trabalhamos com os principais convênios do Brasil. Consulte abaixo ou entre em contato para verificar seu plano.
          </p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative mt-4">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-card to-transparent" />
        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-card to-transparent" />

        <div className="flex animate-marquee gap-4 w-max">
          {allPlans.map((plan, i) => (
            <div
              key={i}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground"
            >
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              {plan.name}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-primary-light p-6">
          <p className="text-sm text-foreground font-medium">
            <span className="font-semibold">Atendimento particular disponível.</span> Não encontrou seu plano?
          </p>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors whitespace-nowrap"
          >
            Entre em contato
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
