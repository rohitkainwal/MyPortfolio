import React from 'react';
import { Code2, Palette, Rocket, Award, Coffee } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <Award size={24} />, value: "3.5+", label: "Years Experience", color: "from-purple-500 to-pink-500" },
    { icon: <Code2 size={24} />, value: "20+", label: "Projects Built", color: "from-pink-500 to-blue-500" },
    { icon: <Coffee size={24} />, value: "1000+", label: "Cups of Coffee", color: "from-blue-500 to-purple-500" }
  ];

  const highlights = [
    {
      icon: <Palette size={28} />,
      title: "Design Background",
      description: "3.5+ years crafting beautiful, user-centric interfaces",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Code2 size={28} />,
      title: "Full-Stack Developer",
      description: "Building scalable applications with MERN stack",
      gradient: "from-pink-500 to-blue-500"
    },
    {
      icon: <Rocket size={28} />,
      title: "Problem Solver",
      description: "Turning complex challenges into elegant solutions",
      gradient: "from-blue-500 to-purple-500"
    }
  ];

  return (
    <section id="about" className="py-20 bg-black px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            I have <span className="text-purple-400 font-semibold">3.5+ years of experience</span> as a Web Designer and I'm transitioning
            into <span className="text-pink-400 font-semibold">full-stack development</span> using the MERN stack.
            I combine design thinking with technical expertise to create exceptional digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="group relative bg-gray-800/50 border border-gray-700 p-6 rounded-2xl hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20 text-center"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl mb-4 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                
                <h3 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </h3>
                
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <div 
              key={index}
              className="group relative bg-gray-800/50 border border-gray-700 p-8 rounded-2xl hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <div className="text-white">{item.icon}</div>
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-pink-500 transition-all duration-300">
                  {item.title}
                </h3>
                
                <p className="text-gray-400 group-hover:text-gray-300 leading-relaxed transition-colors duration-300">
                  {item.description}
                </p>
              </div>

              <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${item.gradient} opacity-0 group-hover:opacity-10 rounded-tl-full transition-opacity duration-500`}></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">
            Want to work together? Let's create something amazing!
          </p>
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
          >
            Get In Touch
            <Rocket size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}