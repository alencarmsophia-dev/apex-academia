import type { ReadingScene, ReadingStat } from "../components/ui/ReadingMorphCard";

export const APEX_CONTACT = {
  brand: "Apex Academia",
  subtitle: "Studio Performance",
  phoneDisplay: "(99) 98473-1371",
  whatsappBase: "https://wa.me/5599984731371",
  addressLine1: "Av. Bernardo Sayão, 1420",
  addressLine2: "Nova Imperatriz · Imperatriz – MA, 65907-000",
  fullAddress: "Av. Bernardo Sayão, 1420, Nova Imperatriz, Imperatriz - MA, 65907-000",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Av.+Bernardo+Say%C3%A3o,+1420,+Nova+Imperatriz,+Imperatriz+-+MA&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsExternalUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Bernardo+Say%C3%A3o,+1420,+Nova+Imperatriz,+Imperatriz+-+MA,+65907-000",
};

export function whatsappLink(message: string) {
  return `${APEX_CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export interface ModalityProgram {
  id: string;
  title: string;
  subtitle: string;
  synopsis: string;
  ctaLabel: string;
  whatsappMessage: string;
  stats: ReadingStat[];
  scenes: ReadingScene[];
}

export const MODALITIES: ModalityProgram[] = [
  {
    id: "forca",
    title: "Força",
    subtitle: "Hipertrofia · Sala principal",
    synopsis:
      "Periodização estruturada com cargas progressivas, máquinas de biomecânica apurada e correção técnica presencial em cada fase do treino.",
    ctaLabel: "Agendar",
    whatsappMessage: "Olá! Quero agendar uma aula experimental de Força & Hipertrofia na Apex Academia.",
    stats: [
      { value: "60 min", label: "Duração" },
      { value: "Alta", label: "Intensidade" },
      { value: "Todos", label: "Níveis" },
      { value: "Seg–Sáb", label: "Acesso", restOnly: true },
    ],
    scenes: [
      { src: "/assets/img/mod-forca.webp", alt: "Atleta preparando levantamento com barra olímpica na Apex Academia" },
      { src: "/assets/img/arena-panoramic.webp", alt: "Vista panorâmica da arena de racks e anilhas da Apex Academia" },
      { src: "/assets/img/mod-hiit.webp", alt: "Pista funcional integrada para treinos de potência" },
    ],
  },
  {
    id: "hiit",
    title: "HIIT Funcional",
    subtitle: "Pista metabólica · Alta queima",
    synopsis:
      "Blocos intervalados com trenó de potência, kettlebells e corda naval para elevar fôlego, agilidade e gasto calórico em turmas reduzidas.",
    ctaLabel: "Agendar",
    whatsappMessage: "Olá! Quero agendar uma aula experimental de HIIT & Funcional na Apex Academia.",
    stats: [
      { value: "45 min", label: "Duração" },
      { value: "Máxima", label: "Intensidade" },
      { value: "Grupos", label: "Formato" },
      { value: "Diário", label: "Turmas", restOnly: true },
    ],
    scenes: [
      { src: "/assets/img/mod-hiit.webp", alt: "Atleta empurrando trenó de potência na pista funcional da Apex" },
      { src: "/assets/img/arena-panoramic.webp", alt: "Pista de sprint e equipamentos funcionais" },
      { src: "/assets/img/mod-cardio.webp", alt: "Estação complementar de cardio" },
    ],
  },
  {
    id: "cardio",
    title: "Cardio Pro",
    subtitle: "Bikes e remos · Zona climatizada",
    synopsis:
      "Sessões focadas em capacidade aeróbica, controle de frequência cardíaca e recuperação ativa em ambiente climatizado e silencioso.",
    ctaLabel: "Agendar",
    whatsappMessage: "Olá! Quero agendar uma aula experimental de Cardio Pro na Apex Academia.",
    stats: [
      { value: "50 min", label: "Duração" },
      { value: "Média+", label: "Intensidade" },
      { value: "Livre", label: "Formato" },
      { value: "Climat.", label: "Ambiente", restOnly: true },
    ],
    scenes: [
      { src: "/assets/img/mod-cardio.webp", alt: "Atleta treinando em bike de performance na sala climatizada" },
      { src: "/assets/img/arena-panoramic.webp", alt: "Estrutura completa da Apex Academia em Imperatriz" },
      { src: "/assets/img/mod-forca.webp", alt: "Área de musculação complementar" },
    ],
  },
];

export const STRUCTURE_PILLARS = [
  {
    code: "01",
    title: "Biomecânica de precisão",
    description:
      "Aparelhos selecionados para amplitude segura, ajustes rápidos e conforto articular do iniciante ao atleta avançado.",
  },
  {
    code: "02",
    title: "Acompanhamento de sala ativo",
    description:
      "Professores presentes na rotina de treino para corrigir postura, calibrar cargas e ajustar sua ficha conforme sua evolução.",
  },
  {
    code: "03",
    title: "Ambiente climatizado e organizado",
    description:
      "Espaço ventilado, iluminação pensada para foco, vestiários completos e fluxo confortável mesmo nos horários de pico.",
  },
];

export interface GymPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  featured?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export const PLANS: GymPlan[] = [
  {
    id: "essencial",
    name: "Essencial",
    tagline: "Para manter consistência na musculação e cardio.",
    monthlyPrice: 129,
    annualPrice: 109,
    features: [
      "Acesso completo à sala de musculação",
      "Zona de cardio com bikes e remos",
      "Ficha de treino personalizada no app",
      "Avaliação inicial de adaptação",
    ],
    ctaLabel: "Escolher Essencial",
    whatsappMessage: "Olá! Tenho interesse no plano Essencial da Apex Academia.",
  },
  {
    id: "performance",
    name: "Performance",
    tagline: "Nossa opção mais completa para evolução contínua.",
    monthlyPrice: 179,
    annualPrice: 149,
    featured: true,
    badge: "Mais escolhido",
    features: [
      "Musculação + HIIT & Funcional ilimitados",
      "Reavaliação física bimestral completa",
      "Ajuste mensal de periodização e carga",
      "Acesso livre em todos os horários",
      "Convidado aos sábados (2x por mês)",
    ],
    ctaLabel: "Quero o Performance",
    whatsappMessage: "Olá! Quero contratar o plano Performance da Apex Academia.",
  },
  {
    id: "black",
    name: "Black",
    tagline: "Acompanhamento próximo para metas aceleradas.",
    monthlyPrice: 289,
    annualPrice: 249,
    features: [
      "Tudo incluído no plano Performance",
      "2 sessões mensais com personal dedicado",
      "Bioimpedância e relatório de evolução",
      "Prioridade no agendamento de turmas",
      "Armário rotativo e kit toalha",
    ],
    ctaLabel: "Escolher Black",
    whatsappMessage: "Olá! Tenho interesse no plano Black da Apex Academia.",
  },
];

export const HOURS = [
  { days: "Segunda a Sexta", time: "05h30 às 22h00" },
  { days: "Sábado", time: "07h00 às 15h00" },
  { days: "Domingo e Feriados", time: "08h00 às 12h00" },
];
