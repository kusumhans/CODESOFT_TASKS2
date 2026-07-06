import React, { createContext, useContext, useState, useEffect } from 'react';
import { loadTasks, saveTasks } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';

const TaskContext = createContext(null);

const SEED_TASKS = [
  { id: crypto.randomUUID(), title: 'Welcome to TaskFlow 👋', completed: false, createdAt: Date.now() },
  { id: crypto.randomUUID(), title: 'Plan weekly grocery list', completed: false, createdAt: Date.now() },
  { id: crypto.randomUUID(), title: 'Ship the todo app', completed: true, createdAt: Date.now() },
];

export function TaskProvider({ children }) {
  // Lazy init: read from localStorage once on first render
  const [tasks, setTasks] = useState(() => loadTasks() ?? SEED_TASKS);

  // Persist to localStorage whenever tasks change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask({ title }) {
    const trimmed = title.trim();
    if (!trimmed) return;
    const newTask = {
      id: crypto.randomUUID(),
      title: trimmed,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast('Task added', 'success');
  }

  function editTask(id, updates) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
    showToast('Task updated', 'info');
  }

  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    showToast('Task deleted', 'danger');
  }

  const value = {
    tasks,
    addTask,
    editTask,
    toggleComplete,
    deleteTask,
    pendingCount: tasks.filter((t) => !t.completed).length,
    completedCount: tasks.filter((t) => t.completed).length,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within a TaskProvider');
  return ctx;
}
