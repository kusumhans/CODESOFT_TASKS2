import React from 'react';
import TaskList from '../components/TaskList.jsx';
import { useTasks } from '../context/TaskContext.jsx';

export default function Completed() {
  const { tasks } = useTasks();
  const completed = tasks.filter((t) => t.completed);

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-neutral-100 mb-1">Completed Tasks</h1>
      <p className="text-sm text-neutral-500 mb-5">{completed.length} task{completed.length !== 1 ? 's' : ''} done</p>
      <TaskList tasks={completed} emptyMessage="Nothing completed yet." />
    </div>
  );
}
