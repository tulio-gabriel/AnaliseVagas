export type WorkModel = "Remoto" | "Híbrido" | "Presencial";
export type Seniority = "Estágio" | "Júnior" | "Pleno" | "Sênior" | "Liderança";

export interface Job {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  companyColor: string;
  category: string;
  location: string;
  workModel: WorkModel;
  seniority: Seniority;
  salaryMin: number;
  salaryMax: number;
  skills: string[];
  postedDaysAgo: number;
  applicants: number;
  summary: string;
  responsibilities: string[];
  benefits: string[];
}

export interface Preferences {
  categories: string[];
  workModels: WorkModel[];
  seniorities: Seniority[];
  skills: string[];
  location: string;
  minSalary: number;
  minScore: number;
}

export interface ScoreCriterion {
  label: string;
  score: number;
  detail: string;
  weight: number;
}

export interface JobScore {
  total: number;
  label: string;
  criteria: ScoreCriterion[];
}

export const CATEGORIES = [
  "Engenharia de Software",
  "Dados & Analytics",
  "Gestão de Produto",
  "Design",
  "DevOps & Cloud",
  "Cibersegurança",
  "Marketing",
  "Finanças",
] as const;

export const WORK_MODELS: WorkModel[] = ["Remoto", "Híbrido", "Presencial"];

export const SENIORITIES: Seniority[] = [
  "Estágio",
  "Júnior",
  "Pleno",
  "Sênior",
  "Liderança",
];

export const SKILLS = [
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "SQL",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "Terraform",
  "Go",
  "Java",
  "Machine Learning",
  "Figma",
  "GraphQL",
  "Visualização de Dados",
  "Estratégia de Produto",
  "Metodologias Ágeis",
  "Excel",
  "Cibersegurança",
  "SEO",
] as const;

export const LOCATIONS = [
  "Qualquer lugar",
  "São Paulo",
  "Rio de Janeiro",
  "Belo Horizonte",
  "Lisboa",
  "Londres",
  "Nova York",
] as const;

export const DEFAULT_PREFERENCES: Preferences = {
  categories: ["Engenharia de Software", "Dados & Analytics"],
  workModels: ["Remoto", "Híbrido"],
  seniorities: ["Pleno", "Sênior"],
  skills: ["TypeScript", "React", "Node.js", "SQL", "AWS"],
  location: "Qualquer lugar",
  minSalary: 3500,
  minScore: 0,
};

export const JOBS: Job[] = [
  {
    id: "job-01",
    title: "Engenheiro(a) Full-Stack Sênior",
    company: "Northstar Labs",
    companyInitials: "NL",
    companyColor: "bg-indigo-600",
    category: "Engenharia de Software",
    location: "Remoto · Brasil",
    workModel: "Remoto",
    seniority: "Sênior",
    salaryMin: 6500,
    salaryMax: 8800,
    skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "AWS", "GraphQL"],
    postedDaysAgo: 1,
    applicants: 34,
    summary:
      "Construa e escale produtos para clientes, desde decisões de arquitetura até interfaces bem acabadas.",
    responsibilities: [
      "Liderar funcionalidades no front-end em React e TypeScript e nos serviços em Node.js",
      "Projetar APIs confiáveis e melhorar o desempenho da plataforma",
      "Mentorar desenvolvedores e conduzir revisões de desenho técnico",
    ],
    benefits: ["Plano de saúde", "Auxílio home office", "Verba de treinamento", "Horário flexível"],
  },
  {
    id: "job-02",
    title: "Engenheiro(a) Backend (Go / Cloud)",
    company: "Orbit Systems",
    companyInitials: "OS",
    companyColor: "bg-sky-600",
    category: "Engenharia de Software",
    location: "São Paulo, SP",
    workModel: "Híbrido",
    seniority: "Pleno",
    salaryMin: 4800,
    salaryMax: 6400,
    skills: ["Go", "Docker", "Kubernetes", "AWS", "SQL", "Terraform"],
    postedDaysAgo: 2,
    applicants: 52,
    summary:
      "Integre a equipe de plataforma na construção de serviços de alta vazão para infraestrutura financeira.",
    responsibilities: [
      "Desenvolver e operar serviços distribuídos em Go",
      "Automatizar infraestrutura com Terraform e Kubernetes",
      "Melhorar observabilidade, confiabilidade e velocidade de entrega",
    ],
    benefits: ["Vale-refeição", "Plano de saúde", "Participação nos lucros", "Jornada híbrida"],
  },
  {
    id: "job-03",
    title: "Analista de Dados",
    company: "Lumen Retail",
    companyInitials: "LR",
    companyColor: "bg-emerald-600",
    category: "Dados & Analytics",
    location: "Remoto · Brasil",
    workModel: "Remoto",
    seniority: "Pleno",
    salaryMin: 3800,
    salaryMax: 5200,
    skills: ["SQL", "Python", "Visualização de Dados", "Excel"],
    postedDaysAgo: 3,
    applicants: 87,
    summary:
      "Transforme dados comerciais em insights claros que orientam decisões de sortimento e crescimento.",
    responsibilities: [
      "Construir painéis e relatórios recorrentes para as áreas de negócio",
      "Analisar o comportamento dos clientes e o desempenho de campanhas",
      "Apoiar produto e marketing na medição de experimentos",
    ],
    benefits: ["Modelo remoto", "Plano de saúde", "Bônus anual", "Férias remuneradas"],
  },
  {
    id: "job-04",
    title: "Product Designer Sênior",
    company: "Forma Studio",
    companyInitials: "FS",
    companyColor: "bg-rose-600",
    category: "Design",
    location: "Lisboa, Portugal",
    workModel: "Híbrido",
    seniority: "Liderança",
    salaryMin: 5200,
    salaryMax: 7000,
    skills: ["Figma", "Estratégia de Produto", "Metodologias Ágeis"],
    postedDaysAgo: 4,
    applicants: 41,
    summary:
      "Defina a linguagem visual e o modelo de interação de uma plataforma colaborativa de design.",
    responsibilities: [
      "Conduzir o design de ponta a ponta das áreas centrais do produto",
      "Manter e evoluir o design system",
      "Trabalhar em parceria com engenharia e liderança de produto",
    ],
    benefits: ["Apoio à mudança", "Plano de saúde", "Horário flexível", "Verba para conferências"],
  },
  {
    id: "job-05",
    title: "Engenheiro(a) de Machine Learning",
    company: "Cortex AI",
    companyInitials: "CA",
    companyColor: "bg-violet-600",
    category: "Dados & Analytics",
    location: "Remoto · Brasil",
    workModel: "Remoto",
    seniority: "Sênior",
    salaryMin: 7800,
    salaryMax: 10500,
    skills: ["Python", "Machine Learning", "SQL", "AWS", "Docker"],
    postedDaysAgo: 1,
    applicants: 63,
    summary:
      "Projete, treine e implante modelos de aprendizado de máquina para processamento inteligente de documentos.",
    responsibilities: [
      "Construir pipelines de ML para produção e frameworks de avaliação",
      "Colaborar com produto para traduzir casos de uso em modelos",
      "Otimizar custo e latência de inferência na nuvem",
    ],
    benefits: ["Participação societária", "Auxílio home office", "Verba de treinamento", "Plano de saúde"],
  },
  {
    id: "job-06",
    title: "Desenvolvedor(a) Frontend (React)",
    company: "Brightpath",
    companyInitials: "BP",
    companyColor: "bg-amber-600",
    category: "Engenharia de Software",
    location: "Belo Horizonte, MG",
    workModel: "Presencial",
    seniority: "Júnior",
    salaryMin: 2400,
    salaryMax: 3400,
    skills: ["React", "TypeScript", "GraphQL"],
    postedDaysAgo: 6,
    applicants: 112,
    summary:
      "Ajude a criar interfaces acessíveis e responsivas para uma plataforma de agendamento em saúde.",
    responsibilities: [
      "Implementar componentes de interface seguindo o design system",
      "Escrever testes e revisar pull requests de colegas",
      "Colaborar com design nos detalhes de interação",
    ],
    benefits: ["Vale-refeição", "Vale-transporte", "Plano de saúde", "Academia no local"],
  },
  {
    id: "job-07",
    title: "Product Manager de Crescimento",
    company: "Tidepool",
    companyInitials: "TP",
    companyColor: "bg-teal-600",
    category: "Gestão de Produto",
    location: "Remoto · Américas",
    workModel: "Remoto",
    seniority: "Sênior",
    salaryMin: 6200,
    salaryMax: 8200,
    skills: ["Estratégia de Produto", "Metodologias Ágeis", "Visualização de Dados", "SQL"],
    postedDaysAgo: 2,
    applicants: 49,
    summary:
      "Lidere o roadmap de aquisição e ativação de uma plataforma de assinatura para criadores.",
    responsibilities: [
      "Definir experimentos de crescimento e priorizar o backlog",
      "Analisar métricas de funil com as equipes de dados e produto",
      "Alinhar stakeholders aos objetivos trimestrais",
    ],
    benefits: ["Modelo remoto", "Participação societária", "Plano de saúde", "Auxílio bem-estar"],
  },
  {
    id: "job-08",
    title: "Engenheiro(a) DevOps",
    company: "Meridian Cloud",
    companyInitials: "MC",
    companyColor: "bg-cyan-600",
    category: "DevOps & Cloud",
    location: "São Paulo, SP",
    workModel: "Híbrido",
    seniority: "Sênior",
    salaryMin: 6000,
    salaryMax: 7900,
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "Python"],
    postedDaysAgo: 5,
    applicants: 38,
    summary:
      "Escale a infraestrutura em nuvem e as ferramentas de desenvolvimento de um SaaS multirregião.",
    responsibilities: [
      "Gerenciar clusters Kubernetes e pipelines de CI/CD",
      "Implementar infraestrutura como código e controles de segurança",
      "Aprimorar resposta a incidentes e monitoramento",
    ],
    benefits: ["Plano de saúde", "Bônus", "Jornada híbrida", "Verba para certificações"],
  },
  {
    id: "job-09",
    title: "Analista de Segurança da Informação",
    company: "Aegis Digital",
    companyInitials: "AD",
    companyColor: "bg-red-600",
    category: "Cibersegurança",
    location: "Londres, Reino Unido",
    workModel: "Presencial",
    seniority: "Pleno",
    salaryMin: 5400,
    salaryMax: 6800,
    skills: ["Cibersegurança", "Python", "SQL"],
    postedDaysAgo: 8,
    applicants: 27,
    summary:
      "Monitore ameaças, investigue incidentes e fortaleça a postura de segurança dos serviços em nuvem.",
    responsibilities: [
      "Triagem de alertas e investigação de incidentes",
      "Executar avaliações de vulnerabilidade e revisões de endurecimento",
      "Documentar playbooks e boas práticas de segurança",
    ],
    benefits: ["Previdência privada", "Plano de saúde", "Verba de treinamento", "Ajuda de custo para deslocamento"],
  },
  {
    id: "job-10",
    title: "Especialista em Marketing de Performance",
    company: "Harborline",
    companyInitials: "HL",
    companyColor: "bg-fuchsia-600",
    category: "Marketing",
    location: "Rio de Janeiro, RJ",
    workModel: "Híbrido",
    seniority: "Pleno",
    salaryMin: 3200,
    salaryMax: 4300,
    skills: ["SEO", "Visualização de Dados", "Excel"],
    postedDaysAgo: 7,
    applicants: 74,
    summary:
      "Planeje e otimize campanhas pagas e orgânicas com foco em retorno mensurável.",
    responsibilities: [
      "Gerenciar orçamentos de mídia paga e estratégias de lances",
      "Reportar desempenho e atribuição das campanhas",
      "Colaborar com conteúdo e produto em iniciativas de SEO",
    ],
    benefits: ["Vale-refeição", "Plano de saúde", "Bônus", "Horário flexível"],
  },
  {
    id: "job-11",
    title: "Analista de Planejamento Financeiro",
    company: "Vantage Capital",
    companyInitials: "VC",
    companyColor: "bg-lime-600",
    category: "Finanças",
    location: "Nova York, NY",
    workModel: "Presencial",
    seniority: "Júnior",
    salaryMin: 4500,
    salaryMax: 5900,
    skills: ["Excel", "SQL", "Python"],
    postedDaysAgo: 9,
    applicants: 91,
    summary:
      "Apoie orçamento, previsão e modelagem financeira para uma gestora de investimentos em expansão.",
    responsibilities: [
      "Construir e manter modelos financeiros e relatórios de variação",
      "Apoiar o planejamento trimestral e relatórios gerenciais",
      "Identificar melhorias nos processos da área financeira",
    ],
    benefits: ["Plano de saúde", "Plano de previdência", "Bônus", "Ajuda de custo para deslocamento"],
  },
  {
    id: "job-12",
    title: "Estagiário(a) de Engenharia",
    company: "Northstar Labs",
    companyInitials: "NL",
    companyColor: "bg-indigo-600",
    category: "Engenharia de Software",
    location: "Remoto · Brasil",
    workModel: "Remoto",
    seniority: "Estágio",
    salaryMin: 1200,
    salaryMax: 1700,
    skills: ["TypeScript", "React"],
    postedDaysAgo: 3,
    applicants: 156,
    summary:
      "Estágio remunerado com mentoria para entregar funcionalidades reais junto ao time de engenharia.",
    responsibilities: [
      "Contribuir com funcionalidades e correções no front-end",
      "Participar de revisões de código e sessões de pair programming",
      "Apresentar o projeto ao final do programa",
    ],
    benefits: ["Mentoria", "Horário flexível", "Verba de treinamento", "Modelo remoto"],
  },
];

const clamp = (value: number) => Math.max(0, Math.min(10, value));
const round = (value: number) => Math.round(value * 10) / 10;

export function scoreLabel(score: number): string {
  if (score >= 8) return "Excelente compatibilidade";
  if (score >= 6) return "Boa compatibilidade";
  if (score >= 4) return "Compatibilidade moderada";
  if (score >= 2) return "Compatibilidade baixa";
  return "Compatibilidade muito baixa";
}

export function scoreTone(score: number): {
  badge: string;
  bar: string;
  text: string;
} {
  if (score >= 8) {
    return {
      badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      bar: "bg-emerald-500",
      text: "text-emerald-700",
    };
  }
  if (score >= 6) {
    return {
      badge: "bg-sky-50 text-sky-700 ring-sky-200",
      bar: "bg-sky-500",
      text: "text-sky-700",
    };
  }
  if (score >= 4) {
    return {
      badge: "bg-amber-50 text-amber-700 ring-amber-200",
      bar: "bg-amber-500",
      text: "text-amber-700",
    };
  }
  return {
    badge: "bg-rose-50 text-rose-700 ring-rose-200",
    bar: "bg-rose-500",
    text: "text-rose-700",
  };
}

export function scoreJob(job: Job, preferences: Preferences): JobScore {
  const criteria: ScoreCriterion[] = [];

  const matchedSkills = job.skills.filter((skill) =>
    preferences.skills.includes(skill)
  );
  const skillsScore =
    preferences.skills.length === 0
      ? 5
      : clamp((matchedSkills.length / job.skills.length) * 10);
  criteria.push({
    label: "Habilidades",
    score: round(skillsScore),
    weight: 0.3,
    detail:
      preferences.skills.length === 0
        ? "Adicione habilidades para personalizar este critério"
        : matchedSkills.length > 0
          ? `${matchedSkills.length} de ${job.skills.length} habilidades exigidas correspondem`
          : "Nenhuma habilidade em comum ainda",
  });

  const categoryScore = preferences.categories.includes(job.category) ? 10 : 3;
  criteria.push({
    label: "Área de interesse",
    score: categoryScore,
    weight: 0.2,
    detail:
      categoryScore === 10
        ? `Corresponde a ${job.category}`
        : `Fora das suas áreas selecionadas (${job.category})`,
  });

  const workModelScore = preferences.workModels.includes(job.workModel) ? 10 : 2;
  criteria.push({
    label: "Modelo de trabalho",
    score: workModelScore,
    weight: 0.15,
    detail:
      workModelScore === 10
        ? `${job.workModel} está entre suas preferências`
        : `${job.workModel} não está entre suas preferências`,
  });

  const seniorityIndex = SENIORITIES.indexOf(job.seniority);
  let seniorityScore = 3;
  if (preferences.seniorities.includes(job.seniority)) {
    seniorityScore = 10;
  } else if (
    preferences.seniorities.some(
      (level) => Math.abs(SENIORITIES.indexOf(level) - seniorityIndex) === 1
    )
  ) {
    seniorityScore = 6;
  }
  criteria.push({
    label: "Senioridade",
    score: seniorityScore,
    weight: 0.15,
    detail:
      seniorityScore === 10
        ? `Corresponde ao nível ${job.seniority}`
        : seniorityScore === 6
          ? `Próximo do nível desejado (${job.seniority})`
          : `Nível ${job.seniority} fora do seu alcance`,
  });

  let locationScore = 3;
  let locationDetail = `${job.location} está fora da sua localização preferida`;
  if (preferences.location === "Qualquer lugar") {
    locationScore = 10;
    locationDetail = "Você aceita qualquer localização";
  } else if (job.location.startsWith(preferences.location)) {
    locationScore = 10;
    locationDetail = `Localizado em ${preferences.location}`;
  } else if (job.workModel === "Remoto") {
    locationScore = 6;
    locationDetail = "Vaga remota fora da sua localização preferida";
  }
  criteria.push({
    label: "Localização",
    score: locationScore,
    weight: 0.1,
    detail: locationDetail,
  });

  let salaryScore = 7;
  let salaryDetail = "Defina um salário mínimo para personalizar este critério";
  if (preferences.minSalary > 0) {
    if (job.salaryMax >= preferences.minSalary * 1.3) {
      salaryScore = 10;
      salaryDetail = "Acima da sua meta salarial";
    } else if (job.salaryMax >= preferences.minSalary) {
      salaryScore = 8;
      salaryDetail = "Atende à sua meta salarial";
    } else if (job.salaryMax >= preferences.minSalary * 0.8) {
      salaryScore = 5;
      salaryDetail = "Um pouco abaixo da sua meta salarial";
    } else {
      salaryScore = 2;
      salaryDetail = "Abaixo da sua meta salarial";
    }
  }
  criteria.push({
    label: "Salário",
    score: salaryScore,
    weight: 0.1,
    detail: salaryDetail,
  });

  const total = round(
    criteria.reduce((sum, criterion) => sum + criterion.score * criterion.weight, 0)
  );

  return { total, label: scoreLabel(total), criteria };
}

export function formatSalary(amount: number): string {
  return `R$ ${amount.toLocaleString("pt-BR")}`;
}

export function formatScore(score: number): string {
  return score.toFixed(1).replace(".", ",");
}

export function formatPosted(days: number): string {
  if (days === 0) return "Hoje";
  if (days === 1) return "1 dia atrás";
  return `${days} dias atrás`;
}
