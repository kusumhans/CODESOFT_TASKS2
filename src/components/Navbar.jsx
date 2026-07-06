import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';

const links = [
  { to: '/', label: 'All Tasks' },
  { to: '/pending', label: 'Pending' },
  { to: '/completed', label: 'Completed' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pendingCount, completedCount } = useTasks();

  const counts = { '/pending': pendingCount, '/completed': completedCount };

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-white text-neutral-900 shadow-sm'
        : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-neutral-950/80 backdrop-blur border-b border-neutral-800">
      <nav className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-neutral-900 font-bold">
              T
            </div>
            <span className="font-semibold text-neutral-100 text-lg">To-Do App</span>
          </div>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-1">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
                {link.label}
                {counts[link.to] !== undefined && (
                  <span className="ml-1.5 text-xs opacity-80">({counts[link.to]})</span>
                )}
              </NavLink>
            ))}
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-neutral-400 hover:bg-neutral-800 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            open ? 'max-h-40 pb-4' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {link.label}
                {counts[link.to] !== undefined && (
                  <span className="ml-1.5 text-xs opacity-80">({counts[link.to]})</span>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
