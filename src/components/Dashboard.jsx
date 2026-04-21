import { ArrowRight, Download, ExternalLink, Infinity as InfinityIcon, Linkedin, Github, Mail } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import GlobeObject from './GlobeObject';
import SkillsAbstractObject from './SkillsAbstractObject';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';

export default function Dashboard() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-8 pb-32">
      
      {/* 1. HERO SECTION */}
      <section id="home" className="relative w-full h-[600px] flex items-center justify-between rounded-3xl overflow-hidden glass-panel border-white/5 border px-12 bg-black/50">
        <div className="z-10 max-w-lg space-y-6">
          <p className="text-white/60 text-lg">Hello, I'm</p>
          <h1 className="text-6xl lg:text-8xl font-bold tracking-tighter leading-none">
            {resumeData.hero.name}
          </h1>
          <p className="text-xl text-white/50 border-b border-white/10 pb-4 inline-block">
            Computer Science Engineering Student <span className="text-neon-cyan text-xs relative bottom-1 uppercase px-1">CSE</span>
          </p>
          <p className="text-white/70">
            {resumeData.hero.tagline}
          </p>

          <div className="flex items-center gap-4 pt-4">
            <a href={`https://${resumeData.hero.contact.linkedin}`} target="_blank" rel="noreferrer" className="p-3 bg-[#0a282f] border border-neon-cyan/50 text-neon-cyan rounded-xl hover:bg-neon-cyan/20 hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <Linkedin size={20} />
            </a>
            <a href={`https://${resumeData.hero.contact.github}`} target="_blank" rel="noreferrer" className="p-3 bg-[#0a282f] border border-neon-cyan/50 text-neon-cyan rounded-xl hover:bg-neon-cyan/20 hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <Github size={20} />
            </a>
            <a href={`mailto:${resumeData.hero.contact.email}`} className="p-3 bg-[#0a282f] border border-neon-cyan/50 text-neon-cyan rounded-xl hover:bg-neon-cyan/20 hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <Mail size={20} />
            </a>
            
            <a 
              href="/resume.pdf" 
              download 
              className="ml-2 px-6 py-3 h-[46px] bg-transparent border border-white/20 text-white rounded-xl flex items-center gap-2 hover:bg-white/5 transition-all text-sm font-medium cursor-pointer"
            >
              Download Resume <Download size={16} />
            </a>
          </div>
        </div>

        {/* 3D GLOBE CONTAINER */}
        <div className="absolute right-0 top-0 w-1/2 h-full z-0">
          <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }}>
            <GlobeObject />
          </Canvas>
        </div>

        {/* Floating Stats */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 glass-panel p-6 space-y-6 z-20 backdrop-blur-xl border border-white/10 bg-black/40">
          <div>
            <div className="text-3xl font-bold text-neon-cyan">4</div>
            <div className="text-xs text-white/50">Total Projects</div>
          </div>
          <div className="w-full h-px bg-white/10" />
          <div>
            <div className="text-3xl font-bold text-neon-cyan">1</div>
            <div className="text-xs text-white/50">App on App Store</div>
          </div>
          <div className="w-full h-px bg-white/10" />
          <div>
            <div className="text-3xl font-bold text-neon-cyan"><InfinityIcon size={24} className="mt-1" /></div>
            <div className="text-xs text-white/50">Determination</div>
          </div>
        </div>
      </section>

      {/* 2 & 3. MAIN BENTO GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Projects & Skills */}
        <div className="col-span-2 space-y-8">
          
          {/* Projects Area */}
          <section id="projects" className="glass-panel p-8 bg-black/50 border border-white/5 pt-16 scroll-mt-8">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#00f0ff]" />
              <h2 className="text-xl font-bold">Featured Projects</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Petzy Card */}
              <motion.div whileHover={{ scale: 1.02 }} className="glass-panel p-6 bg-black/40 border border-white/5 flex flex-col justify-between group overflow-hidden relative">
                <div className="z-10 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-bold text-xl">
                      🐾
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Petzy</h3>
                      <p className="text-[10px] text-neon-cyan uppercase">iOS App • Live on App Store</p>
                    </div>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed max-w-[80%]">
                    A pet care companion app to manage your pets' health, activities and essentials.
                  </p>
                  <a href="https://apps.apple.com/in/app/petzy/id6760581376" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0a282f] border border-neon-cyan/30 text-neon-cyan text-xs font-bold rounded-lg transition-all group-hover:bg-neon-cyan/20 group-hover:border-neon-cyan/60 hover:scale-105">
                    View on App Store <ExternalLink size={12} />
                  </a>
                </div>
                {/* Mockup Placeholder - Styled after Splash Screen */}
                <div className="absolute -right-6 -bottom-10 w-44 h-72 bg-[#0051ba] rounded-[32px] border-4 border-black/90 flex flex-col items-center justify-center pt-8 shadow-2xl opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:-translate-y-4">
                   <div className="flex flex-col items-center gap-2">
                     <div className="text-white text-3xl">🐾🐾</div>
                     <div className="font-bold text-white tracking-widest text-3xl drop-shadow-lg">PetZy</div>
                     <div className="text-[10px] text-white/80 font-medium text-center px-4">Your pet's health companion</div>
                   </div>
                   <div className="absolute top-3 w-14 h-4 bg-black rounded-full" />
                </div>
              </motion.div>

              {/* Data Yami Card */}
              <motion.div whileHover={{ scale: 1.02 }} className="glass-panel p-6 bg-black/40 border border-white/5 flex flex-col justify-between group overflow-hidden relative">
                <div className="z-10 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-transparent border border-white/20 rounded-xl flex items-center justify-center text-white">
                      <div className="w-4 h-4 border border-neon-cyan" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Data Yami</h3>
                      <p className="text-[10px] text-neon-cyan uppercase">AI-Powered Data Analysis</p>
                    </div>
                  </div>
                  <p className="text-xs text-white/60 font-mono">
                    Upload CSV &rarr; Clean &rarr; Analyze &rarr; Insights &rarr; Business Recommendations.
                  </p>
                  <p className="text-xs text-white/40">An agent-based system for smart decision making.</p>
                  
                  <a 
                    href="https://datayami-v12-lxdspepgvikagcjsc7wztg.streamlit.app/" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/5 border border-white/10 text-white/80 text-xs font-bold rounded-lg transition-all group-hover:bg-white/10 group-hover:border-neon-cyan/40 hover:scale-105"
                  >
                    View Project <ArrowRight size={12} />
                  </a>
                </div>
                {/* Dashboard Mockup Placeholder */}
                <div className="absolute -right-12 -bottom-12 w-64 h-48 bg-[#0a0a0a] border border-white/5 rounded-xl p-4 opacity-40 group-hover:opacity-80 transition-all duration-500 shadow-2xl flex flex-col gap-2 group-hover:-translate-y-2">
                   {/* Logo overlay for datayami */}
                   <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity">
                      <div className="w-16 h-16 border-2 border-neon-cyan rounded-full rotate-45 flex items-center justify-center">
                        <div className="w-8 h-8 bg-neon-cyan/40 rounded-sm" />
                      </div>
                   </div>
                  <div className="w-full flex gap-2">
                    <div className="w-1/3 h-8 bg-[#111] rounded" />
                    <div className="w-2/3 h-8 bg-[#111] rounded" />
                  </div>
                  <div className="w-full h-24 flex items-end gap-1 px-2 border-b border-white/5 pb-2">
                    {[4,7,3,8,5,9,4,6].map((h,i) => (
                      <div key={i} className="w-full bg-neon-cyan/30 rounded-t-sm" style={{height: `${h*10}%`}} />
                    ))}
                  </div>
                </div>
              </motion.div>

            </div>
          </section>

          {/* Skills Area */}
          <section id="skills" className="glass-panel p-8 bg-black/50 border border-white/5 relative overflow-hidden pt-16 scroll-mt-8">
             <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#00f0ff]" />
              <h2 className="text-xl font-bold">What I Do</h2>
            </div>
            
            <div className="flex">
              <div className="w-2/3 space-y-4 z-10">
                <p className="text-white/70 text-sm max-w-sm">
                  I love solving complex problems, building efficient systems, and turning ideas into impactful products.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {["C", "Python", "Data Structures", "System Design", "Problem Solving", "Data Handling", "Swift", "React"].map(skill => (
                    <span 
                      key={skill} 
                      className="px-6 py-4 text-sm bg-[#0a0a0a] border border-white/5 rounded-xl text-white/80 transition-all cursor-default shadow-lg hover:border-white/10 hover:bg-[#111] flex items-center justify-center min-w-[80px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3D Skills Abstract Tracker */}
              <div className="w-1/3 absolute right-0 top-0 h-full pointer-events-none">
                <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }}>
                  <SkillsAbstractObject />
                </Canvas>
              </div>
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: Experience */}
        <section id="experience" className="glass-panel p-8 bg-black/50 border border-white/5 space-y-8 pt-16 scroll-mt-8">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#00f0ff]" />
              <h2 className="text-xl font-bold">Experience</h2>
            </div>

            <div className="relative border-l border-white/10 ml-3 space-y-12 pb-4">
              {resumeData.experience.map((exp, idx) => (
                <div key={exp.id} className="relative pl-8">
                  <div className="absolute -left-[21px] top-1 w-10 h-10 bg-black border border-white/10 rounded-lg flex items-center justify-center">
                    <div className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-neon-cyan shadow-[0_0_15px_#00f0ff]' : 'bg-white/30'}`} />
                  </div>
                  <h3 className="font-bold text-white flex items-center gap-3">
                    {exp.role} 
                  </h3>
                  <p className="text-xs text-white/50 mt-1">{exp.company}</p>
                  
                  <ul className="text-xs text-white/60 mt-3 space-y-2 list-disc list-inside">
                    {exp.details.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
        </section>

      </div>

      {/* 4. Let's Connect (Preserved & Polished) */}
      <section id="contact" className="glass-panel p-8 bg-black/50 border border-white/5 w-full pt-16 scroll-mt-8">
         <div className="flex items-center gap-2 mb-8">
            <div className="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#00f0ff]" />
            <h2 className="text-xl font-bold">Let's Connect</h2>
          </div>

          <form 
            className="w-full space-y-4"
            action={`mailto:${resumeData.hero.contact.email}`}
            method="post" 
            encType="text/plain"
          >
            <div className="flex gap-4">
              <input type="text" name="name" placeholder="Your Name" className="w-1/2 p-4 bg-black/40 border border-white/10 text-white focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all rounded-lg font-mono text-sm" required />
              <input type="email" name="email" placeholder="Your Email" className="w-1/2 p-4 bg-black/40 border border-white/10 text-white focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all rounded-lg font-mono text-sm" required />
            </div>
            <textarea name="message" rows="4" placeholder="Your Message" className="w-full p-4 bg-black/40 border border-white/10 text-white focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all rounded-lg font-mono text-sm resize-none" required></textarea>
            
            <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#005f73] via-neon-cyan to-[#005f73] text-black font-bold uppercase tracking-widest rounded-lg hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 flex justify-center items-center gap-2">
              <ArrowRight size={18} /> Send Message
            </button>
          </form>
      </section>

    </div>
  );
}
