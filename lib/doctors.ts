export interface Doctor {
  slug: string;
  name: string;
  crm: string;
  specialties: string[];
  bio: string;
  photo: string;
  education: string[];
}

export const DOCTORS: Doctor[] = [
  {
    slug: "dra-ana-beatriz",
    name: "Dra. Ana Beatriz Souza",
    crm: "CRM/SP 187432",
    specialties: ["clinica-geral", "pediatria"],
    bio: "Médica com 15 anos de experiência em clínica geral e pediatria. Formada pela FMUSP com residência no Hospital das Clínicas, dedica-se ao cuidado integral de crianças e adultos com atenção e humanidade.",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&crop=face",
    education: [
      "Faculdade de Medicina USP (FMUSP)",
      "Residência Médica — Hospital das Clínicas SP",
      "Especialização em Pediatria — UNIFESP",
    ],
  },
  {
    slug: "dr-carlos-mendes",
    name: "Dr. Carlos Eduardo Mendes",
    crm: "CRM/SP 203841",
    specialties: ["clinica-geral"],
    bio: "Especialista em clínica médica e medicina preventiva. Referência em check-up executivo e acompanhamento de doenças crônicas, com abordagem baseada em evidências e foco na qualidade de vida do paciente.",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop&crop=face",
    education: [
      "Faculdade de Medicina UNICAMP",
      "Residência em Clínica Médica — Hospital Albert Einstein",
    ],
  },
  {
    slug: "dr-roberto-figueiredo",
    name: "Dr. Roberto Figueiredo",
    crm: "CRM/SP 145623",
    specialties: ["cardiologia"],
    bio: "Cardiologista com 20 anos de experiência, especializado em cardiologia intervencionista e prevenção cardiovascular. Realizou fellowship no Cleveland Clinic nos EUA, trazendo o que há de mais moderno na área.",
    photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=500&fit=crop&crop=face",
    education: [
      "Faculdade de Medicina Santa Casa SP",
      "Residência em Cardiologia — InCor/HCFMUSP",
      "Fellowship em Cardiologia Intervencionista — Cleveland Clinic, EUA",
    ],
  },
  {
    slug: "dra-patricia-lima",
    name: "Dra. Patrícia Lima",
    crm: "CRM/SP 219876",
    specialties: ["cardiologia"],
    bio: "Cardiologista clínica com foco em cardiologia da mulher e doenças cardiovasculares em gestantes. Apaixonada pelo cuidado feminino, realiza avaliações minuciosas e atendimento humanizado.",
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop&crop=face",
    education: [
      "Faculdade de Medicina USP Ribeirão Preto",
      "Residência em Cardiologia — Hospital do Coração (HCor)",
    ],
  },
  {
    slug: "dra-juliana-costa",
    name: "Dra. Juliana Costa",
    crm: "CRM/SP 234512",
    specialties: ["dermatologia"],
    bio: "Dermatologista com expertise em dermatoscopia, tratamentos estéticos e doenças inflamatórias da pele. Comprometida com o rastreamento precoce do câncer de pele e a saúde cutânea em todas as idades.",
    photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=500&fit=crop&crop=face",
    education: [
      "Faculdade de Medicina UNIFESP",
      "Residência em Dermatologia — Hospital do Servidor Público Estadual",
    ],
  },
  {
    slug: "dr-marcelo-santos",
    name: "Dr. Marcelo Santos",
    crm: "CRM/SP 178934",
    specialties: ["ortopedia"],
    bio: "Ortopedista e traumatologista especializado em cirurgia do joelho e medicina esportiva. Atende atletas de alto rendimento e pacientes com lesões cotidianas, sempre com foco na rápida recuperação.",
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=500&fit=crop&crop=face",
    education: [
      "Faculdade de Medicina PUC-SP",
      "Residência em Ortopedia e Traumatologia — Hospital das Clínicas",
      "Fellow em Cirurgia do Joelho — Hospital Sírio-Libanês",
    ],
  },
  {
    slug: "dra-fernanda-alves",
    name: "Dra. Fernanda Alves",
    crm: "CRM/SP 256789",
    specialties: ["ginecologia"],
    bio: "Ginecologista e obstetra com atenção especial à saúde da mulher em todas as fases da vida, da adolescência ao climatério. Atendimento empático e individualizado, respeitando a história de cada paciente.",
    photo: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=500&fit=crop&crop=face",
    education: [
      "Faculdade de Medicina USP",
      "Residência em Ginecologia e Obstetrícia — Hospital das Clínicas",
    ],
  },
  {
    slug: "dr-thiago-oliveira",
    name: "Dr. Thiago Oliveira",
    crm: "CRM/SP 198234",
    specialties: ["neurologia"],
    bio: "Neurologista com atuação em cefaleia, epilepsia e doenças neurodegenerativas. Pesquisador associado à UNIFESP, combina o rigor científico com um atendimento próximo e cuidadoso.",
    photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=500&fit=crop&crop=face",
    education: [
      "Faculdade de Medicina UNIFESP",
      "Residência em Neurologia — Hospital São Paulo",
      "Mestrado em Neurociências — UNIFESP",
    ],
  },
  {
    slug: "dra-camila-ferreira",
    name: "Dra. Camila Ferreira",
    crm: "CRM/SP 267431",
    specialties: ["oftalmologia"],
    bio: "Oftalmologista especializada em catarata, glaucoma e cirurgia refrativa. Referência em tecnologia diagnóstica ocular, utiliza equipamentos de última geração para diagnóstico precoce e tratamento preciso.",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face",
    education: [
      "Faculdade de Medicina UFRJ",
      "Residência em Oftalmologia — Hospital São Geraldo/UFMG",
      "Especialização em Glaucoma — UNICAMP",
    ],
  },
];

export function getDoctorBySlug(slug: string): Doctor | undefined {
  return DOCTORS.find((d) => d.slug === slug);
}
