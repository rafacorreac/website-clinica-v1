"use client";

import { Phone } from "lucide-react";

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta na Clínica Vita."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-lg transition-transform hover:scale-110 hover:shadow-xl"
      aria-label="Agendar via WhatsApp"
    >
      <Phone className="h-6 w-6 text-white" />
    </a>
  );
}
