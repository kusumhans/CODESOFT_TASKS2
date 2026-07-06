import React, { useState, useRef } from 'react';
import TaskForm from './TaskForm.jsx';
import { useTasks } from '../context/TaskContext.jsx';

export default function TaskItem({ task }) {
  const { editTask, toggleComplete, deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const checkRef = useRef(null);

  function handleToggle() {
    // Direct DOM manipulation for a quick "pop" using classList,
    // layered on top of the React state update.
    const el = checkRef.current;
    if (el) {
      el.classList.remove('animate-popIn');
      // eslint-disable-next-line no-unused-expressions
      void el.offsetWidth; // force reflow so the animation can replay
      el.classList.add('animate-popIn');
    }
    toggleComplete(task.id);
  }

  if (isEditing) {
    return (
      <TaskForm
        initialTask={task}
        onCancel={() => setIsEditing(false)}
        onSubmit={(updates) => {
          editTask(task.id, updates);
          setIsEditing(false);
        }}
      />
    );
  }

  return (
    <div className="group flex items-center gap-3  bg-neutral-200 rounded-2xl border border-neutral-800 p-4 hover:border-neutral-700 hover:shadow-md hover:shadow-black/20 transition-all animate-fadeSlideIn">
      <button
        onClick={handleToggle}
        aria-label={task.completed ? 'Mark as pending' : 'Mark as completed'}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors bg-white hover:bg-gray-200 ${
          task.completed
            ? 'bg-white border-white'
            : 'border-neutral-600  hover:border-neutral-400'
        }`}
      >
        {task.completed && (
          <svg
            ref={checkRef}
            xmlns="http://www.w3.org/2000/svg"
            className="w-3 h-3 text-neutral-900"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M16.704 5.29a1 1 0 010 1.415l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.414L8.5 12.086l6.79-6.796a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </button>

      <p
        className={`flex-1 min-w-0 text-sm font-medium break-words ${
          task.completed ? 'line-through text-neutral-500' : 'text-black'
        }`}
      >
        {task.title}
      </p>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 sm:opacity-100 sm:group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setIsEditing(true)}
          aria-label="Edit task"
          className="p-2 rounded-lg text-neutral-500 hover:text-neutral-100 hover:bg-neutral-800 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          aria-label="Delete task"
          className="p-2 rounded-lg text-neutral-500 hover:text-red-400 hover:bg-red-950/40 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
