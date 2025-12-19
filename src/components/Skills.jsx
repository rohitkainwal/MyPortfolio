import React, { useState } from 'react';
import { Code, Server, Wrench } from 'lucide-react';

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-black px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
            Skills & Technologies
          </span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A comprehensive toolkit for building modern web applications
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        <Box 
          title="Frontend" 
          items={["HTML", "CSS", "JavaScript", "React", "Tailwind"]}
          icon={<Code size={24} />}
          gradient="from-purple-500 to-pink-500"
        />
        <Box 
          title="Backend" 
          items={["Node.js", "Express", "MongoDB"]}
          icon={<Server size={24} />}
          gradient="from-pink-500 to-blue-500"
        />
        <Box 
          title="Tools" 
          items={["Git", "GitHub", "Figma", "Vite"]}
          icon={<Wrench size={24} />}
          gradient="from-blue-500 to-purple-500"
        />
      </div>
    </section>
  );
}

function Box({ title, items, icon, gradient }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative bg-gray-800/50 border border-gray-700 p-8 rounded-2xl hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
      
      <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
        <div className="text-white">{icon}</div>
      </div>

      <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-pink-500 transition-all duration-300">
        {title}
      </h3>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div 
            key={item}
            className="flex items-center gap-3 text-gray-300 group-hover:text-white transition-all duration-300"
            style={{
              animation: isHovered ? `slideIn 0.3s ease-out ${index * 0.1}s forwards` : 'none',
              opacity: isHovered ? 1 : 0.8
            }}
          >
            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${gradient} group-hover:w-3 group-hover:h-3 transition-all duration-300`}></div>
            <span className="font-medium">{item}</span>
          </div>
        ))}
      </div>

      <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 rounded-bl-full transition-opacity duration-500`}></div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(-10px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}