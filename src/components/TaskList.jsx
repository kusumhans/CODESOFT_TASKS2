import React from 'react';
import TaskItem from './TaskItem.jsx';
import EmptyState from './EmptyState.jsx';

export default function TaskList({ tasks, emptyMessage }) {
  if (tasks.length === 0) {
    return <EmptyState message={emptyMessage} />;
  }

  return (
    <div className="flex flex-col gap-3 ">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
