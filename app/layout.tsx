import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

export const metadata: Metadata = {
  title: "Clínica Vita — Medicina de Excelência em São Paulo",
  description:
    "Clínica médica multiespecialidade em São Paulo. Cardiologia, dermatologia, ortopedia, ginecologia e muito mais. Atendemos os principais convênios. Agende sua consulta.",
  keywords: [
    "clínica médica",
    "médico em São Paulo",
    "convênio médico",
    "agendamento de consulta",
    "cardiologia",
    "dermatologia",
    "ortopedia",
    "ginecologia",
    "pediatria",
    "neurologia",
  ],
  openGraph: {
    title: "Clínica Vita — Medicina de Excelência",
    description: "Cuidado que você merece, perto de você. Atendimento humanizado com especialistas de confiança.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
