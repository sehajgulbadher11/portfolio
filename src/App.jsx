import React from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import './styles/index.css';

function App() {
  return (
    <div className="w-screen h-screen bg-[#050505] text-white flex overflow-hidden font-sans relative">
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT (Scrollable area) */}
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden no-scrollbar relative p-8">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
