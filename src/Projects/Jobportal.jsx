import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Card } from './Card';  

export const Jobportal = () => {
  const techStack = [
    'MongoDB',
    'Express.js',
    'React',
    'Node.js',
    'JWT',
    'Tailwind CSS'
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Card */}
        <div className="w-full">
          <Card />
        </div>

        {/* Right Side - Project Details */}
        <div className="space-y-6">
          {/* Project Name */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Job Portal Application
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#1E90FF] to-[#4169E1]" />
          </div>

          {/* Description */}
          <p className="text-gray-300 text-lg leading-relaxed">
            A comprehensive full-stack job portal that connects employers with job seekers. 
            Features real-time notifications, advanced search filters, and an intuitive 
            dashboard for managing applications.
          </p>

          {/* Tools/Tech Stack */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#1E90FF]" />
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-gradient-to-r from-[#1E90FF]/20 to-[#4169E1]/20 border border-[#1E90FF]/30 text-[#1E90FF] rounded-full text-sm font-semibold backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#1E90FF]/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="https://job-portal-eosin-theta.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-[#1E90FF] to-[#4169E1] text-white rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-[#1E90FF]/50 hover:scale-105"
            >
              <ExternalLink size={20} />
              Live Demo
            </a>
            <a
              href="https://github.com/Rohit08488/job-portal.git"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white bg-opacity-10 backdrop-blur-md border border-[#1E90FF] text-[#1E90FF] rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 hover:bg-opacity-20 hover:scale-105"
            >
              <Github size={20} />
              Frontend Code
            </a>
            <a
              href="https://github.com/Rohit08488/Job-portalbackend"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white bg-opacity-10 backdrop-blur-md border border-[#1E90FF] text-[#1E90FF] rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 hover:bg-opacity-20 hover:scale-105"
            >
              <Github size={20} />
              Backend Code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};