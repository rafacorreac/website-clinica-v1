import Link from "next/link";
import { Cross, MapPin, Phone, Clock, Instagram } from "lucide-react";
import { SPECIALTIES } from "@/lib/specialties";

export function Footer() {
  const featuredSpecialties = SPECIALTIES.slice(0, 5);

  return (
    <footer className="bg-foreground text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Col 1: Logo + tagline */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Cross className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">Clínica Vita</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Medicina de excelência com atendimento humanizado. Cuidando da sua saúde em São Paulo há mais de 15 anos.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
            >
              <Instagram className="h-4 w-4" />
              @clinicavita
            </a>
          </div>

          {/* Col 2: Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-4">Especialidades</h3>
            <ul className="space-y-2">
              {featuredSpecialties.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/especialidades/${s.slug}`}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/especialidades" className="text-sm text-primary hover:text-primary/80 transition-colors">
                  Ver todas →
                </Link>
              </li>
            </ul>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40 mt-6 mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {[
                { label: "Corpo Clínico", href: "/corpo-clinico" },
                { label: "Convênios", href: "/#convenios" },
                { label: "Contato", href: "/contato" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-4">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-white/70">
                  Av. Paulista, 1578, Bela Vista<br />
                  São Paulo — SP, 01310-200
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a href="tel:+551133334444" className="text-sm text-white/70 hover:text-white transition-colors">
                  (11) 3333-4444
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div className="text-sm text-white/70">
                  <p>Segunda a Sexta: 7h às 19h</p>
                  <p>Sábado: 8h às 13h</p>
                </div>
              </li>
            </ul>
            <a
              href="https://wa.me/5511999887766?text=Olá! Gostaria de agendar uma consulta na Clínica Vita."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600 transition-colors"
            >
              <Phone className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Clínica Vita. Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/40">
            CNPJ 00.000.000/0001-00 — CRM Estabelecimento SP-0012345
          </p>
        </div>
      </div>
    </footer>
  );
}
