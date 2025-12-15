import React from 'react';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  // Alternate animation direction based on index
  const isEven = index % 2 === 0;
  
  return (
    <motion.div
      initial={{ x: isEven ? -100 : 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: false, amount: 0.3 }} // allow re-animation
      className="group block py-12 hover:bg-gray-50 transition-colors rounded-3xl px-4"
    >
      <a 
        href={project.link || "#"} 
        target={project.link ? "_blank" : "_self"}
        rel="noopener noreferrer"
        className="grid md:grid-cols-12 gap-8 items-center"
      >
        {/* Date/ID */}
        <div className="md:col-span-1 text-sm font-mono text-gray-400">
           {project.year}
        </div>

        {/* Title & Category */}
        <div className="md:col-span-5">
           <div className="flex items-center gap-4 mb-2">
             <span className="px-3 py-1 rounded-full border border-black text-xs font-bold uppercase tracking-wider bg-white">
               {project.category}
             </span>
           </div>
           <h3 className="text-3xl md:text-5xl font-bold text-black group-hover:text-[#1967D2] transition-colors">
             {project.title}
           </h3>
           <p className="mt-4 text-lg text-gray-600 leading-relaxed max-w-md">
             {project.description}
           </p>
        </div>

        {/* Image Preview - Appears large */}
        <div className="md:col-span-5 relative">
          <div className="aspect-[16/9] overflow-hidden rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all transform group-hover:-translate-y-1">
             <img
               src={project.image}
               alt={project.title}
               className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
             />
          </div>
        </div>

        {/* Arrow */}
        <div className="md:col-span-1 flex justify-end">
           <div className="w-12 h-12 rounded-full border-2 border-black flex items-center justify-center bg-white text-black group-hover:bg-black group-hover:text-white transition-all">
             <ArrowUpRight size={24} />
           </div>
        </div>
      </a>
    </motion.div>
  );
};

export default ProjectCard;