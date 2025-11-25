// src/context/HabitsContext.js
import React, { createContext, useContext, useMemo, useState } from 'react';

const HabitsContext = createContext();

const initialHabits = [
  {
    id: '1',
    title: 'Ler 10 páginas',
    description: 'Leitura diária para evoluir um pouquinho todo dia.',
    freq: 'Todos os dias',
    streak: 3,
    doneToday: false
  },
  {
    id: '2',
    title: 'Beber 2L de água',
    description: 'Manter o corpo hidratado ao longo do dia.',
    freq: 'Seg–Sex',
    streak: 7,
    doneToday: false
  },
  {
    id: '3',
    title: 'Estudar 30min',
    description: 'Estudo focado em programação.',
    freq: 'Todos os dias',
    streak: 1,
    doneToday: false
  }
];

export function HabitsProvider({ children }) {
  const [habits, setHabits] = useState(initialHabits);

  function toggleToday(id) {
    setHabits(prev =>
      prev.map(habit =>
        habit.id === id ? { ...habit, doneToday: !habit.doneToday } : habit
      )
    );
  }

  function addHabit({ title, description, freq }) {
    const newHabit = {
      id: String(Date.now()),
      title,
      description: description || '',
      freq: freq || 'Todos os dias',
      streak: 0,
      doneToday: false
    };
    setHabits(prev => [...prev, newHabit]);
  }

  const activeCount = habits.length;

  const doneTodayCount = useMemo(
    () => habits.filter(h => h.doneToday).length,
    [habits]
  );

  const bestStreak = useMemo(
    () => (habits.length ? Math.max(...habits.map(h => h.streak)) : 0),
    [habits]
  );

  const value = {
    habits,
    toggleToday,
    addHabit,
    activeCount,
    doneTodayCount,
    bestStreak
  };

  return (
    <HabitsContext.Provider value={value}>
      {children}
    </HabitsContext.Provider>
  );
}

export function useHabits() {
  const ctx = useContext(HabitsContext);
  if (!ctx) {
    throw new Error('useHabits deve ser usado dentro de HabitsProvider');
  }
  return ctx;
}
