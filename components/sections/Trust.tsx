"use client";

import { motion } from "framer-motion";
import { Award, Heart, Microscope } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const PILLARS = [
  {
    icon: Award,
    title: "Equipe Especializada",
    description:
      "Médicos com formação nas melhores faculdades do Brasil e experiência em hospitais de referência. CRM ativo e atualização contínua.",
  },
  {
    icon: Heart,
    title: "Atendimento Humanizado",
    description:
      "Acreditamos que medicina é relação. Cada consulta é conduzida com escuta ativa, respeito e atenção individualizada ao paciente.",
  },
  {
    icon: Microscope,
    title: "Tecnologia de Ponta",
    description:
      "Equipamentos modernos para diagnósticos precisos. Integramos resultados de exames digitalmente para agilizar seu atendimento.",
  },
];

export function Trust() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="bg-primary-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex flex-col items-start gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-md">
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{pillar.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
