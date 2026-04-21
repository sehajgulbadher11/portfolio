import React, { useState } from 'react';
import { Home, FolderGit2, Briefcase, Code2, User, Mail } from 'lucide-react';

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState("Home");

  const navItems = [
    { icon: <Home size={18} />, label: "Home", href: "#home" },
    { icon: <FolderGit2 size={18} />, label: "Projects", href: "#projects" },
    { icon: <Briefcase size={18} />, label: "Experience", href: "#experience" },
    { icon: <Code2 size={18} />, label: "Skills", href: "#skills" },
    { icon: <Mail size={18} />, label: "Contact", href: "#contact" },
  ];

  return (
    <aside className="w-64 h-full border-r border-white/5 bg-[#030303] flex flex-col items-center py-10 sticky top-0 shrink-0">
      {/* Logo */}
      <div className="mb-12">
        <h1 className="text-3xl font-mono text-white/50 tracking-tighter">
          <span className="text-neon-cyan">SG</span>
        </h1>
      </div>

      {/* Nav */}
      <nav className="w-full px-6 space-y-4">
        {navItems.map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              setActiveItem(item.label);
              document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
              activeItem === item.label
                ? 'bg-white/5 text-neon-cyan shadow-[inset_0_0_20px_rgba(0,240,255,0.1)] border border-neon-cyan/20' 
                : 'text-white/40 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            {item.icon}
            <span className="font-medium text-sm">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="mt-auto pb-4 text-xs font-mono text-white/20">
        © 2026 Sehaj Gulbadher
      </div>
    </aside>
  );
}
