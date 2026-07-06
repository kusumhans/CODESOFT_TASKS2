import React, { useState, useEffect, useRef } from 'react';

export default function TaskForm({ initialTask = null, onSubmit, onCancel }) {
  const isEditing = Boolean(initialTask);
  const [title, setTitle] = useState(initialTask?.title ?? '');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title });
    if (!isEditing) {
      setTitle('');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-neutral-300 rounded-2xl shadow-sm border border-neutral-800 p-4 sm:p-5 ${
        isEditing ? '' : 'animate-fadeSlideIn'
      }`}
    >
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <input
          ref={inputRef}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 w-full rounded-xl border border-neutral-700 bg-neutral-100 text-neutral-800 placeholder-neutral-500 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:border-transparent transition text-base"
        />

        <div className="flex items-center gap-2 flex-shrink-0">
          {isEditing && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-xl text-sm font-medium text-neutral-400 hover:bg-neutral-800 transition"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="px-4 py-2 rounded-xl text-sm  text-white font-medium bg-sky-600 active:scale-95 hover:font-medium hover:text-gray-900 hover:bg-sky-500 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            {isEditing ? 'Save changes' : 'Add task'}
          </button>
        </div>
      </div>
    </form>
  );
}
