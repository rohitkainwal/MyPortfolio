import React from 'react';
import { Heart, ArrowUp, Github, Linkedin, Mail, Code2 } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: <Github size={20} />, href: "https://github.com/rohitkainwal", label: "GitHub" },
    { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/ajay-kumar-9844ba383/", label: "LinkedIn" },
    { icon: <Mail size={20} />, href: "mailto:Rohitkainwal@gmail.com", label: "Email" },
    { icon: <Code2 size={20} />, href: "#projects", label: "Projects" }
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent mb-4">
              Ajay.dev
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building beautiful and functional web experiences with modern technologies.
            </p>
          </div>

          <div className="text-center">
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="text-center md:text-right">
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex justify-center md:justify-end gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-gray-800/50 border border-gray-700 rounded-lg hover:border-purple-500/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/20"
                  aria-label={social.label}
                >
                  <div className="text-gray-400 group-hover:text-purple-400 transition-colors">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mb-6"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-500 text-sm text-center md:text-left">
            <p className="flex items-center justify-center md:justify-start gap-2">
              © {new Date().getFullYear()} Ajay Kumar. Made with 
              <Heart size={16} className="text-pink-500 animate-pulse" fill="currentColor" />
              and React
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
            aria-label="Scroll to top"
          >
            <span className="text-sm text-gray-400 group-hover:text-purple-400 transition-colors">
              Back to Top
            </span>
            <ArrowUp size={16} className="text-gray-400 group-hover:text-purple-400 group-hover:-translate-y-1 transition-all" />
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-600">
            Built with React • Tailwind CSS • Lucide Icons
          </p>
        </div>
      </div>
    </footer>
  );
}