import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Pending from './pages/Pending.jsx';
import Completed from './pages/Completed.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pending" element={<Pending />} />
          <Route path="/completed" element={<Completed />} />
          <Route
            path="*"
            element={
              <div className="text-center py-20 text-neutral-500">
                Page not found.
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
