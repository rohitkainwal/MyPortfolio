import React, { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack shopping application with cart, payments, and admin dashboard",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    title: "Task Management App",
    description: "Collaborative task tracker with real-time updates and team features",
    tech: ["React", "Firebase", "Tailwind"],
    github: "https://github.com"
  },
  {
    title: "Weather Dashboard",
    description: "Interactive weather app with forecasts and beautiful visualizations",
    tech: ["React", "API", "Chart.js"],
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    title: "Portfolio Builder",
    description: "Dynamic portfolio generator with customizable themes and templates",
    tech: ["React", "TypeScript", "CSS"],
    github: "https://github.com"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-black">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A collection of projects showcasing my skills in web development
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={i} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);

  const gradients = [
    "from-purple-500/20 to-pink-500/20",
    "from-pink-500/20 to-blue-500/20",
    "from-blue-500/20 to-purple-500/20",
    "from-purple-500/20 to-blue-500/20"
  ];

  const borderGradients = [
    "from-purple-500 to-pink-500",
    "from-pink-500 to-blue-500",
    "from-blue-500 to-purple-500",
    "from-purple-500 to-blue-500"
  ];

  return (
    <div 
      className="group relative bg-gray-800/50 border border-gray-700 p-6 rounded-2xl hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index % 4]} opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500`}></div>
      
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${borderGradients[index % 4]} rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-5xl font-bold text-gray-800 group-hover:text-gray-700 transition-colors">
            0{index + 1}
          </span>
          <div className="flex gap-2">
            {project.live && (
              <a 
                href={project.live} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-gray-700/50 rounded-lg hover:bg-purple-500/20 transition-all duration-300 hover:scale-110"
              >
                <ExternalLink size={20} className="text-gray-400 group-hover:text-purple-400" />
              </a>
            )}
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 bg-gray-700/50 rounded-lg hover:bg-pink-500/20 transition-all duration-300 hover:scale-110"
            >
              <Github size={20} className="text-gray-400 group-hover:text-pink-400" />
            </a>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-pink-500 transition-all duration-300">
          {project.title}
        </h3>

        <p className="text-gray-400 group-hover:text-gray-300 mb-6 leading-relaxed transition-colors duration-300">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech, techIndex) => (
            <span 
              key={tech} 
              className="px-3 py-1.5 bg-gray-700/50 border border-gray-600 text-sm rounded-lg text-gray-300 group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all duration-300 hover:scale-110"
              style={{
                animation: isHovered ? `techPop 0.3s ease-out ${techIndex * 0.05}s forwards` : 'none'
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-purple-500/10 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      <style jsx>{`
        @keyframes techPop {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}