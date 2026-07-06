import React from 'react';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import { useTasks } from '../context/TaskContext.jsx';

export default function Home() {
  const { tasks, addTask } = useTasks();

  const pending = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);

  return (
    <div className="flex flex-col gap-8">
      <section >
        <h1 className="text-3xl sm:text-5xl font-bold font-serif text-neutral-800 mb-3 flex items-center justify-center " >All Tasks</h1>
        <p className="text-base text-neutral-500 mb-7  flex items-center justify-center ">
          {pending.length} pending · {completed.length} completed
        </p>
        <TaskForm onSubmit={addTask} />
      </section>

      <section>
        <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wide mb-3">
          Pending ({pending.length})
        </h2>
        <TaskList tasks={pending} emptyMessage="No pending tasks — you're all caught up!" />
      </section>

      <section>
        <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wide mb-3">
          Completed ({completed.length})
        </h2>
        <TaskList tasks={completed} emptyMessage="Nothing completed yet." />
      </section>
    </div>
  );
}
