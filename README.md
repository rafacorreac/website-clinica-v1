# Website — Clínica Médica Privada

Site institucional para clínica médica brasileira. Vitrine de especialidades, corpo clínico, convênios e sinais de confiança, com suporte a **tema claro/escuro**.

**Demo:** https://website-clinica-v1.vercel.app

---

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — animações de entrada e transições de seção
- **next-themes** — alternância de tema claro/escuro
- **lucide-react** — ícones
- Deploy em **Vercel**

## O que o projeto demonstra

- Dark mode com `next-themes` via provider dedicado
- Rota dinâmica de especialidades (`/especialidades/[slug]`) além da listagem
- Página de corpo clínico e de contato dedicadas
- Composição por seções desacopladas (Hero, Especialidades, Médicos em destaque, Convênios, Trust, Localização)
- Botão flutuante de WhatsApp
- Layout responsivo e animado

## Estrutura

```
app/
  page.tsx                 # home
  corpo-clinico/           # equipe médica
  especialidades/[slug]/   # especialidades (rota dinâmica) + listagem
  contato/
components/
  providers/theme-provider.tsx
  layout/                  # Navbar, Footer
  sections/                # Hero, Especialidades, MedicosDestaque, Convenios, Trust, Localizacao
  ui/WhatsAppFab.tsx
```

## Rodando localmente

```bash
npm install
npm run dev
# http://localhost:3000
```

---

*Projeto de portfólio — desenvolvimento front-end com Next.js.*
