import {
  Heart,
  Stethoscope,
  ScanSearch,
  Bone,
  Baby,
  Brain,
  Eye,
  Activity,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Specialty {
  slug: string;
  name: string;
  icon: LucideIcon;
  shortDescription: string;
  longDescription: string;
  conditions: string[];
  doctorSlugs: string[];
}

export const SPECIALTIES: Specialty[] = [
  {
    slug: "clinica-geral",
    name: "Clínica Geral",
    icon: Stethoscope,
    shortDescription: "Atendimento primário e diagnóstico geral",
    longDescription:
      "A Clínica Geral é a porta de entrada do sistema de saúde e o elo entre o paciente e os demais especialistas. Nossos clínicos gerais realizam consultas de rotina, check-ups preventivos, avaliação e tratamento de doenças agudas e crônicas, além de encaminhar para especialidades quando necessário. O acompanhamento longitudinal do paciente garante um cuidado integral, humanizado e personalizado.",
    conditions: [
      "Gripes e resfriados",
      "Hipertensão arterial",
      "Diabetes tipo 2",
      "Check-up preventivo",
      "Infecções diversas",
      "Doenças crônicas",
    ],
    doctorSlugs: ["dra-ana-beatriz", "dr-carlos-mendes"],
  },
  {
    slug: "cardiologia",
    name: "Cardiologia",
    icon: Heart,
    shortDescription: "Cuidado completo do coração e sistema cardiovascular",
    longDescription:
      "Nossa equipe de cardiologia oferece diagnóstico e tratamento completo das doenças do coração e do sistema cardiovascular. Utilizamos tecnologia de ponta para exames como ecocardiograma, teste ergométrico e holter. A prevenção cardiovascular é nossa prioridade: trabalhamos para identificar e reduzir fatores de risco antes que se tornem problemas graves.",
    conditions: [
      "Hipertensão arterial",
      "Insuficiência cardíaca",
      "Arritmias cardíacas",
      "Doença coronariana",
      "Prevenção cardiovascular",
      "Valvopatias",
    ],
    doctorSlugs: ["dr-roberto-figueiredo", "dra-patricia-lima"],
  },
  {
    slug: "dermatologia",
    name: "Dermatologia",
    icon: ScanSearch,
    shortDescription: "Saúde e estética da pele, cabelo e unhas",
    longDescription:
      "A dermatologia cuida de diversas condições que afetam a pele, cabelo e unhas. Nossa equipe está capacitada para diagnóstico e tratamento de doenças inflamatórias, infecciosas, autoimunes e tumorais da pele. Também realizamos procedimentos estéticos e dermatoscopia para rastreamento precoce de câncer de pele.",
    conditions: [
      "Acne",
      "Dermatite atópica",
      "Psoríase",
      "Melanoma e câncer de pele",
      "Envelhecimento cutâneo",
      "Queda de cabelo (alopecia)",
    ],
    doctorSlugs: ["dra-juliana-costa"],
  },
  {
    slug: "ortopedia",
    name: "Ortopedia",
    icon: Bone,
    shortDescription: "Tratamento do sistema musculoesquelético",
    longDescription:
      "Nossa equipe ortopédica trata lesões e doenças dos ossos, articulações, músculos, tendões e ligamentos. Atuamos tanto clinicamente quanto cirurgicamente, com foco em reabilitação e retorno à qualidade de vida. Temos expertise em medicina esportiva, cirurgia do joelho e tratamento de lesões por esforço repetitivo.",
    conditions: [
      "Lombalgia e cervicalgia",
      "Artrose e artrite",
      "Lesões esportivas",
      "Fraturas e traumas",
      "Tendinite e bursite",
      "Hérnia de disco",
    ],
    doctorSlugs: ["dr-marcelo-santos"],
  },
  {
    slug: "ginecologia",
    name: "Ginecologia",
    icon: Activity,
    shortDescription: "Saúde integral da mulher em todas as fases da vida",
    longDescription:
      "A ginecologia acompanha a saúde da mulher da adolescência ao climatério. Nossa equipe oferece consultas preventivas, rastreamento de câncer ginecológico, acompanhamento de gestações de baixo risco, tratamento de doenças ginecológicas e orientação sobre saúde sexual e reprodutiva. O atendimento é feito com sensibilidade e respeito.",
    conditions: [
      "Prevenção do câncer cervical (Papanicolau)",
      "Endometriose",
      "Síndrome do ovário policístico",
      "Climatério e menopausa",
      "Planejamento familiar",
      "Infecções ginecológicas",
    ],
    doctorSlugs: ["dra-fernanda-alves"],
  },
  {
    slug: "neurologia",
    name: "Neurologia",
    icon: Brain,
    shortDescription: "Diagnóstico e tratamento do sistema nervoso",
    longDescription:
      "A neurologia trata doenças do cérebro, medula espinhal e nervos periféricos. Nossa equipe possui expertise em cefaleia, epilepsia, doenças neurodegenerativas e transtornos do movimento. Contamos com ferramentas diagnósticas modernas e acompanhamento contínuo para garantir a melhor qualidade de vida aos nossos pacientes.",
    conditions: [
      "Enxaqueca e cefaleia",
      "Epilepsia",
      "AVC e doenças cerebrovasculares",
      "Doença de Parkinson",
      "Esclerose múltipla",
      "Neuropatias periféricas",
    ],
    doctorSlugs: ["dr-thiago-oliveira"],
  },
  {
    slug: "oftalmologia",
    name: "Oftalmologia",
    icon: Eye,
    shortDescription: "Cuidado completo da visão e saúde ocular",
    longDescription:
      "A oftalmologia cuida da saúde dos olhos e da visão. Realizamos exames completos de acuidade visual, fundo de olho, pressão intraocular e diagnóstico de patologias como catarata, glaucoma e degeneração macular. Contamos com equipamentos de última geração para diagnóstico precoce e tratamento eficaz.",
    conditions: [
      "Miopia, hipermetropia e astigmatismo",
      "Catarata",
      "Glaucoma",
      "Degeneração macular",
      "Olho seco",
      "Estrabismo",
    ],
    doctorSlugs: ["dra-camila-ferreira"],
  },
  {
    slug: "pediatria",
    name: "Pediatria",
    icon: Baby,
    shortDescription: "Saúde e desenvolvimento de crianças e adolescentes",
    longDescription:
      "Nossa pediatria acompanha o crescimento saudável de crianças e adolescentes, desde o recém-nascido até os 18 anos. Realizamos consultas de puericultura, controle de vacinação, diagnóstico e tratamento de doenças comuns da infância, além de orientação nutricional e de desenvolvimento. Atendimento acolhedor para deixar crianças e pais mais tranquilos.",
    conditions: [
      "Acompanhamento do desenvolvimento",
      "Vacinação e puericultura",
      "Infecções respiratórias",
      "Alergias e asma",
      "Nutrição infantil",
      "Transtornos do desenvolvimento",
    ],
    doctorSlugs: ["dra-ana-beatriz"],
  },
];

export function getSpecialtyBySlug(slug: string): Specialty | undefined {
  return SPECIALTIES.find((s) => s.slug === slug);
}
