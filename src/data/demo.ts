// Dados demonstrativos do STREAK. Nada aqui vem de um banco de dados:
// tudo é gerado de forma determinística para apresentar a interface.

export type Frequency = "daily" | "weekly";
export type HabitIconName =
  | "brain"
  | "book"
  | "dumbbell"
  | "droplets"
  | "languages"
  | "moon"
  | "pen"
  | "sparkles";

export interface Habit {
  id: string;
  name: string;
  description: string;
  frequency: Frequency;
  target: number;
  unit: string;
  icon: HabitIconName;
  /** Dias anteriores a hoje, do mais antigo ao mais recente. */
  history: boolean[];
  /** Dias consecutivos até ontem. */
  streak: number;
  /** Maior sequência registrada até ontem. */
  best: number;
  /** Sessões já feitas nesta semana, sem contar hoje (hábitos semanais). */
  weekBase: number;
  doneToday: boolean;
}

export const HISTORY_DAYS = 125;

function rand(seed: number, d: number) {
  const x = Math.sin(seed * 12.9898 + d * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function buildHistory(seed: number, streak: number, rate: number): boolean[] {
  return Array.from({ length: HISTORY_DAYS }, (_, d) => {
    const fromEnd = HISTORY_DAYS - d; // 1 = ontem
    if (fromEnd <= streak) return true;
    if (fromEnd === streak + 1) return false;
    return rand(seed, d) < rate;
  });
}

export function longestRun(days: boolean[]) {
  let best = 0;
  let run = 0;
  for (const done of days) {
    run = done ? run + 1 : 0;
    if (run > best) best = run;
  }
  return best;
}

interface Seed {
  id: string;
  name: string;
  description: string;
  frequency: Frequency;
  target: number;
  unit: string;
  icon: HabitIconName;
  streak: number;
  rate: number;
  weekBase: number;
  doneToday: boolean;
}

const seeds: Seed[] = [
  {
    id: "meditar",
    name: "Meditar",
    description: "Dez minutos de atenção plena logo ao acordar.",
    frequency: "daily",
    target: 10,
    unit: "min",
    icon: "brain",
    streak: 41,
    rate: 0.88,
    weekBase: 0,
    doneToday: true,
  },
  {
    id: "ler",
    name: "Ler",
    description: "Algumas páginas de um bom livro antes de dormir.",
    frequency: "daily",
    target: 20,
    unit: "páginas",
    icon: "book",
    streak: 12,
    rate: 0.82,
    weekBase: 0,
    doneToday: true,
  },
  {
    id: "treinar",
    name: "Treinar",
    description: "Musculação ou corrida, o que o dia permitir.",
    frequency: "weekly",
    target: 4,
    unit: "sessões",
    icon: "dumbbell",
    streak: 2,
    rate: 0.55,
    weekBase: 2,
    doneToday: false,
  },
  {
    id: "agua",
    name: "Beber água",
    description: "Manter a hidratação ao longo do dia.",
    frequency: "daily",
    target: 8,
    unit: "copos",
    icon: "droplets",
    streak: 23,
    rate: 0.9,
    weekBase: 0,
    doneToday: true,
  },
  {
    id: "ingles",
    name: "Estudar inglês",
    description: "Prática de vocabulário e escuta ativa.",
    frequency: "daily",
    target: 30,
    unit: "min",
    icon: "languages",
    streak: 16,
    rate: 0.74,
    weekBase: 0,
    doneToday: false,
  },
  {
    id: "dormir",
    name: "Dormir antes das 23h",
    description: "Telas desligadas e luz baixa para descansar melhor.",
    frequency: "daily",
    target: 1,
    unit: "vez",
    icon: "moon",
    streak: 3,
    rate: 0.68,
    weekBase: 0,
    doneToday: false,
  },
  {
    id: "diario",
    name: "Escrever no diário",
    description: "Registrar ideias, aprendizados e gratidão.",
    frequency: "weekly",
    target: 3,
    unit: "vezes",
    icon: "pen",
    streak: 0,
    rate: 0.45,
    weekBase: 1,
    doneToday: false,
  },
];

export const initialHabits: Habit[] = seeds.map((s, i) => {
  const history = buildHistory(i + 1, s.streak, s.rate);
  return {
    id: s.id,
    name: s.name,
    description: s.description,
    frequency: s.frequency,
    target: s.target,
    unit: s.unit,
    icon: s.icon,
    history,
    streak: s.streak,
    best: longestRun(history),
    weekBase: s.weekBase,
    doneToday: s.doneToday,
  };
});

export const demoUser = {
  name: "Rafael Lopes",
  firstName: "Rafael",
  initials: "RL",
  memberSince: "março de 2026",
  xp: 4820,
  level: 12,
  levelStartXp: 4400,
  nextLevelXp: 5200,
  /** Dias consecutivos com ao menos um hábito concluído, até ontem. */
  overallStreak: 41,
};

export const monthlyHistory = [
  { month: "Jul", rate: 62, done: 118 },
  { month: "Ago", rate: 68, done: 131 },
  { month: "Set", rate: 71, done: 134 },
  { month: "Out", rate: 77, done: 149 },
  { month: "Nov", rate: 81, done: 152 },
  { month: "Dez", rate: 84, done: 142 },
];

export const MILESTONES = [
  { days: 7, title: "Primeira semana" },
  { days: 14, title: "Duas semanas" },
  { days: 30, title: "Um mês inteiro" },
  { days: 60, title: "Dois meses" },
  { days: 100, title: "Centenário" },
  { days: 365, title: "Um ano completo" },
] as const;

// ---------- Helpers ----------

export const currentStreak = (h: Habit) => h.streak + (h.doneToday ? 1 : 0);
export const bestStreak = (h: Habit) => Math.max(h.best, currentStreak(h));
export const totalDone = (h: Habit) => h.history.filter(Boolean).length + (h.doneToday ? 1 : 0);

export function goalLabel(h: Pick<Habit, "target" | "unit" | "frequency">) {
  return `${h.target} ${h.unit} por ${h.frequency === "daily" ? "dia" : "semana"}`;
}

/** Fração de hábitos concluídos em cada dia, incluindo hoje como último item. */
export function dailyFractions(habits: Habit[]): number[] {
  const withHistory = habits.filter((h) => h.history.length === HISTORY_DAYS);
  const past = Array.from({ length: HISTORY_DAYS }, (_, d) => {
    if (withHistory.length === 0) return 0;
    const done = withHistory.filter((h) => h.history[d]).length;
    return done / withHistory.length;
  });
  const today = habits.length === 0 ? 0 : habits.filter((h) => h.doneToday).length / habits.length;
  return [...past, today];
}

export function formatNumber(n: number) {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
