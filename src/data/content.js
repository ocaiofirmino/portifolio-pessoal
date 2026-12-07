export const profile = {
  name: "Caio Firmino da Silva Barbosa",
  shortName: "Caio Firmino",
  location: "Rio de Janeiro, RJ",
  phone: "(21) 96871-8287",
  email: "caio.firmino002@gmail.com",
  github: "github.com/ocaiofirmino",
  githubUrl: "https://github.com/ocaiofirmino",
  linkedin: "linkedin.com/in/caio-firmino-115344236",
  linkedinUrl: "https://linkedin.com/in/caio-firmino-115344236",
  role: "Suporte de TI N1 | Técnico de Suporte",
  summary:
    "Estudo Análise e Desenvolvimento de Sistemas na UNISUAM e estou em transição para suporte de TI. No backoffice do SAC da Drogaria Venancio, faço triagem e acompanho ocorrências em sistemas internos. Tenho prática com Windows e Linux, curso de manutenção de computadores e noções de redes.",
};

export const skills = [
  {
    group: "Atendimento e triagem",
    items: ["Registro e classificação de ocorrências", "Acompanhamento e encaminhamento de demandas", "Orientação a usuários", "Comunicação com lojas e logística"],
  },
  {
    group: "Base técnica para suporte",
    items: ["Windows e Linux", "Montagem e manutenção de computadores", "Diagnóstico básico de hardware e software", "Fundamentos de redes"],
  },
  {
    group: "Sistemas e ferramentas",
    items: ["Sistemas internos e de vendas", "Excel intermediário", "Word e Outlook", "Git e GitHub"],
  },
];

export const projects = [
  {
    id: "zelo",
    name: "Zelo — Finanças pessoais",
    period: "2026",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "SQLite / Cloudflare D1", "ExcelJS"],
    description:
      "MVP de controle financeiro pessoal com dashboard, cadastro de receitas e despesas, acompanhamento de parcelas, metas e limites por categoria. Interface responsiva com modo demonstração e exportação de extratos para Excel, CSV e Power BI.",
    href: "https://github.com/ocaiofirmino/zelo-financas",
    demoUrl: "https://zelo-financas.vercel.app",
    status: "Publicado · MVP v0.1.0",
  },
  {
    id: "fitmanager",
    name: "FitManager",
    period: "2026",
    stack: ["HTML", "CSS", "JavaScript", "Supabase"],
    description:
      "Sistema de gerenciamento para academias, com front-end em HTML, CSS e JavaScript puro. Dashboard, controle de dados e autenticação com Supabase como backend.",
    href: "https://github.com/ocaiofirmino/fitmanager",
    status: "Publicado",
  },
  {
    id: "junta-ai",
    name: "Junta.ai",
    period: "2026 · projeto final do curso +praTi e Codifica",
    stack: ["React", "Vite", "Spring Boot", "PostgreSQL", "Azure"],
    description:
      "Assistente financeiro desenvolvido em equipe como projeto final do curso Desenvolvedor Full Stack Júnior da +praTi e Codifica. No front-end, desenvolvi a página de perfil em React e Vite e fiz ajustes de navegação e responsividade no celular.",
    href: "https://github.com/Junta-ai-br/junta-ai",
    demoUrl: "https://junta-ai.com/",
    status: "Publicado",
  },
  {
    id: "site-clima",
    name: "Consulte o Clima",
    period: "2025",
    stack: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API"],
    description:
      "Consulta de clima em tempo real com previsão para 5 dias, via OpenWeatherMap. Fundo com animações reativas à condição climática (sol, nuvens, chuva, neve) e layout mobile-first.",
    href: "https://github.com/ocaiofirmino/site-clima",
    status: "Publicado",
  },
];

// timeline no estilo "git log" — cada experiência é um commit
export const experience = [
  {
    hash: "d9a640f",
    role: "Operador de Telemarketing (Backoffice SAC)",
    org: "Drogaria Venancio",
    period: "Out 2026 — atual",
    bullets: [
      "Registro, classifico e atualizo ocorrências de clientes nos sistemas internos.",
      "Faço a triagem e encaminho demandas para SAC, logística e lojas.",
      "Acompanho as tratativas e mantenho os setores responsáveis informados sobre as pendências.",
    ],
  },
  {
    hash: "a1c3f9e",
    role: "Assistente Administrativo",
    org: "Città Vet",
    period: "Jun 2026 — Set 2026",
    bullets: [
      "Atualizei controles em Excel e conferi informações de exames e cobranças de laboratórios.",
      "Atendi clientes e apoiei a organização de agendas, caixa e estoque.",
      "Calculei comissões e acompanhei contas a pagar e a receber.",
    ],
  },
  {
    hash: "7e2b40d",
    role: "Atendente",
    org: "PetFun (Anteriormente Espaço Pet)",
    period: "Dez 2025 — Jun 2026",
    bullets: [
      "Atendi clientes via WhatsApp e plataforma de televendas, esclarecendo dúvidas e acompanhando solicitações.",
      "Organizei demandas operacionais e comerciais do setor.",
    ],
  },
  {
    hash: "5f819ac",
    role: "Assistente de Gerente",
    org: "Rede Pés e Patas",
    period: "Fev 2025 — Dez 2025",
    bullets: [
      "Orientei a equipe no uso do sistema de vendas e apoiei a resolução de problemas operacionais.",
      "Apoiei a organização das escalas e as conferências de caixa e estoque.",
    ],
  },
  {
    hash: "2d904b1",
    role: "Atendente",
    org: "Rede Pés e Patas",
    period: "Mai 2024 — Fev 2025",
    bullets: [
      "Atendimento direto ao cliente e suporte no uso de sistemas de vendas.",
      "Organização de produtos e controle do fluxo de estoque da loja.",
    ],
  },
];

export const education = [
  {
    school: "UNISUAM",
    degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    period: "2025 — atual",
  },
  {
    school: "Senac",
    degree: "Técnico em Logística",
    period: "Concluído em jul/2023",
  },
  {
    school: "CIEP 223 Olympio Marquês dos Santos",
    degree: "Ensino Médio Completo",
    period: "Concluído em 2020",
  },
];

export const courses = [
  { name: "Montagem e Manutenção de Computadores", org: "MicroRio", status: "Concluído em nov/2021" },
  { name: "Excel Intermediário", org: "Fundação Bradesco", status: "Concluído em out/2026" },
  { name: "Desenvolvedor Full Stack Júnior", org: "+praTi e Codifica", status: "Concluído em nov/2026" },
  { name: "Crie um site simples usando HTML, CSS e JavaScript", org: "Fundação Bradesco", status: "Concluído" },
];
