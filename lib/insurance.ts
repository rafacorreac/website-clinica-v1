export interface InsurancePlan {
  name: string;
  category: "premium" | "standard" | "regional";
}

export const INSURANCE_PLANS: InsurancePlan[] = [
  { name: "Unimed", category: "premium" },
  { name: "Bradesco Saúde", category: "premium" },
  { name: "SulAmérica", category: "premium" },
  { name: "Amil", category: "premium" },
  { name: "Porto Seguro Saúde", category: "standard" },
  { name: "Hapvida", category: "regional" },
  { name: "NotreDame Intermédica", category: "regional" },
  { name: "Prevent Senior", category: "regional" },
  { name: "Golden Cross", category: "standard" },
  { name: "Cassi", category: "standard" },
  { name: "Geap Saúde", category: "standard" },
  { name: "Particular", category: "standard" },
];
