import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import {
  initialHabits,
  type Frequency,
  type Habit,
  type HabitIconName,
} from "@/data/demo";

export interface NewHabitInput {
  name: string;
  description: string;
  frequency: Frequency;
  target: number;
  unit: string;
}

interface HabitsContextValue {
  habits: Habit[];
  toggleHabit: (id: string) => void;
  addHabit: (input: NewHabitInput) => void;
}

const HabitsContext = createContext<HabitsContextValue | null>(null);

// Estado apenas em memória: serve para demonstrar a interface e é
// descartado ao recarregar a página.
export function HabitsProvider({ children }: { children: ReactNode }) {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);

  const toggleHabit = useCallback((id: string) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, doneToday: !h.doneToday } : h)));
  }, []);

  const addHabit = useCallback((input: NewHabitInput) => {
    const icon: HabitIconName = "sparkles";
    setHabits((prev) => [
      ...prev,
      {
        ...input,
        id: `novo-${prev.length + 1}`,
        icon,
        history: [],
        streak: 0,
        best: 0,
        weekBase: 0,
        doneToday: false,
      },
    ]);
  }, []);

  const value = useMemo(() => ({ habits, toggleHabit, addHabit }), [habits, toggleHabit, addHabit]);

  return <HabitsContext.Provider value={value}>{children}</HabitsContext.Provider>;
}

export function useHabits() {
  const ctx = useContext(HabitsContext);
  if (!ctx) throw new Error("useHabits precisa estar dentro de HabitsProvider");
  return ctx;
}
