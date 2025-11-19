import { useState } from 'react';
import { Code, Server, Palette, Wrench, Database, Layout } from 'lucide-react';

export default function CosmicSkills() {
  const [activeCategory, setActiveCategory] = useState(null);

    const skillCategories = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: Layout,
      color: '#1E90FF',
      skills: [
        { name: 'React.js', level: 50 },
        { name: 'Tailwind CSS', level: 45 },
        { name: 'HTML5 & CSS3', level: 45 },
        { name: 'JavaScript (ES6+)', level: 40 },
        { name: 'Responsive Design', level: 58 },
        { name: 'Flexbox & Grid', level: 52 }
      ]
    },
    {
      id: 'backend',
      title: 'Backend & Full Stack',
      icon: Server,
      color: '#4169E1',
      skills: [
        { name: 'Node.js', level: 45 },
        { name: 'Express.js', level: 48 },
        { name: 'MongoDB', level: 62 },
        { name: 'REST API', level: 56 }
      ]
    },
    {
      id: 'database',
      title: 'Database',
      icon: Database,
      color: '#00CED1',
      skills: [
        { name: 'MongoDB', level: 62 },
        { name: 'Database Design', level: 40 },
        { name: 'Data Modeling', level: 58 }
      ]
    },
    {
      id: 'deployment',
      title: 'Deployment & Hosting',
      icon: Code,
      color: '#9370DB',
      skills: [
        { name: 'Vercel', level: 88 },
        { name: 'Netlify', level: 85 },
        { name: 'Render', level: 80 }
      ]
    },
    {
      id: 'uiux',
      title: 'UI/UX & Visual Design',
      icon: Palette,
      color: '#FF69B4',
      skills: [
        { name: 'Modern Layouts', level: 50 },
        { name: 'Space-themed Design', level: 42 },
        { name: 'Animation', level: 45 },
        { name: 'User Experience', level: 45 }
      ]
    },
    {
      id: 'tools',
      title: 'Workflow & Tools',
      icon: Wrench,
      color: '#FFD700',
      skills: [
        { name: 'Git & GitHub', level: 48 },
        { name: 'VS Code', level: 55 },
        { name: 'Debugging', level: 60 },
        { name: 'Problem Solving', level: 70 }
      ]
    }
  ];

  return (
    <section id="skills" className="min-h-screen py-20 px-4 relative">
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white font-audiowide mb-4">
            <span className="text-[#1E90FF]">{'<'}</span>
            {' '}Technical Skills{' '}
            <span className="text-[#4169E1]">{'/>'}</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-[#1E90FF] to-[#4169E1] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Navigating the tech cosmos with a diverse arsenal of modern technologies
          </p>
        </div>

      {/* Tech Stack Summary */}
       <div className="mt-10 text-center">
           <div className="inline-block bg-[#0D1F3C]/50 backdrop-blur-sm border border-[#1E90FF]/20 rounded-xl p-8">
             <h3 className="text-2xl font-bold text-white font-orbitron mb-4">
               Core Tech Stack
             </h3>
             <div className="flex flex-wrap justify-center gap-3">
               {['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'JavaScript', 'Git'].map((tech) => (
                 <span
                   key={tech}
                   className="px-4 py-2 bg-[#1E90FF]/10 border border-[#1E90FF]/30 rounded-lg text-[#1E90FF] font-semibold text-sm hover:bg-[#1E90FF]/20 hover:border-[#1E90FF]/50 transition-all duration-300"
                 >
                   {tech}
                 </span>
               ))}
           </div>
           </div>
         </div>

         {/* Skills Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
           {skillCategories.map((category) => {
             const Icon = category.icon;
             const isActive = activeCategory === category.id;
             return (
               <div
                 key={category.id}
                 className="group relative bg-[#0D1F3C]/50 backdrop-blur-sm border border-[#1E90FF]/20 rounded-xl p-6 hover:border-[#1E90FF]/60 transition-all duration-300 cursor-pointer"
                 onMouseEnter={() => setActiveCategory(category.id)}
                 onMouseLeave={() => setActiveCategory(null)}
                 style={{
                   boxShadow: isActive ? `0 0 30px ${category.color}40` : 'none',
                 }}
               >
                 {/* Category Header */}
                 <div className="flex items-center gap-3 mb-6">
                   <div
                     className="p-3 rounded-lg"
                     style={{
                       background: `${category.color}20`,
                       border: `1px solid ${category.color}40`,
                     }}
                   >
                     <Icon size={24} style={{ color: category.color }} />
                   </div>
                   <h3 className="text-xl font-bold text-white font-orbitron">
                     {category.title}
                   </h3>
                 </div>

                 {/* Skills List */}
                 <div className="space-y-4">
                   {category.skills.map((skill, index) => (
                     <div key={index} className="space-y-2">
                       <div className="flex justify-between items-center">
                         <span className="text-gray-300 text-sm font-medium">
                           {skill.name}
                         </span>
                         <span
                           className="text-xs font-bold"
                           style={{ color: category.color }}
                         >
                           {skill.level}%
                         </span>
                       </div>
                      <div className="h-2 bg-[#0A1428] rounded-full overflow-hidden">
                         <div
                           className="h-full rounded-full transition-all duration-1000 ease-out"
                           style={{
                             width: isActive ? `${skill.level}%` : '0%',
                             background: `linear-gradient(90deg, ${category.color}, ${category.color}CC)`,
                             boxShadow: `0 0 10px ${category.color}80`,
                           }}
                         />
                       </div>
                     </div>
                   ))}
                 </div>

                 {/* Hover Glow Effect */}
                 <div
                   className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                   style={{
                     background: `radial-gradient(circle at 50% 50%, ${category.color}10, transparent 70%)`,
                   }}
                 />
               </div>
             );
           })}
         </div>        
        
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Audiowide&family=Orbitron:wght@400;500;600;700;800;900&display=swap');
        
        .font-audiowide {
          font-family: 'Audiowide', cursive;
        }
        
        .font-orbitron {
          font-family: 'Orbitron', sans-serif;
        }
      `}</style>
    </section>
  );
}