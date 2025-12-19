import React, { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Code2 } from 'lucide-react';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Frontend / MERN Stack Developer';
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden bg-black">
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          <span className="text-sm text-gray-300">Available for work</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
          Hi, I'm <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">Ajay Kumar</span>
        </h1>

        <div className="mb-4 h-16 flex items-center justify-center">
          <p className="text-xl md:text-2xl text-gray-300 font-medium">
            {displayText}
            <span className="inline-block w-0.5 h-6 bg-purple-500 ml-1 animate-pulse"></span>
          </p>
        </div>

        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          with strong UI skills and hands-on experience in React, Node.js and MongoDB. 
          I build beautiful, responsive web applications that users love.
        </p>

        <div className="flex justify-center gap-4 mt-8">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
             className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-purple-500/20 hover:border-purple-500 transition-all duration-300 hover:scale-110">
            <Github size={24} className="text-gray-300" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
             className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-blue-500/20 hover:border-blue-500 transition-all duration-300 hover:scale-110">
            <Linkedin size={24} className="text-gray-300" />
          </a>
          <a href="mailto:ajay@example.com"
             className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-pink-500/20 hover:border-pink-500 transition-all duration-300 hover:scale-110">
            <Mail size={24} className="text-gray-300" />
          </a>
          <a href="#projects"
             className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-green-500/20 hover:border-green-500 transition-all duration-300 hover:scale-110">
            <Code2 size={24} className="text-gray-300" />
          </a>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <a href="#projects" 
             className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
            View Projects
            <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
          </a>
          <a href="/resume.pdf" download 
             className="px-8 py-4 bg-gray-800/50 border-2 border-purple-500/50 rounded-lg font-semibold text-white hover:bg-purple-500/10 hover:border-purple-500 transition-all duration-300 hover:scale-105">
            Download Resume
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown size={32} className="text-purple-400/50" />
        </div>
      </div>
    </section>
  );
}