import React from 'react';
import TaskList from '../components/TaskList.jsx';
import { useTasks } from '../context/TaskContext.jsx';

export default function Pending() {
  const { tasks } = useTasks();
  const pending = tasks.filter((t) => !t.completed);

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-neutral-700 mb-1">Pending Tasks</h1>
      <p className="text-sm text-neutral-100 mb-5">{pending.length} task{pending.length !== 1 ? 's' : ''} left to do</p>
      <TaskList tasks={pending} emptyMessage="No pending tasks — you're all caught up!" />
    </div>
  );
}
