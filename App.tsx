import React from 'react';
import PhysicsHero from './components/PhysicsHero';
import Navigation from './components/Navigation';
import ProjectCard from './components/ProjectCard';
import BlogSection from './components/BlogSection';
import ParticleBackground from './components/ParticleBackground';
import { HERO_TEXT, PROJECTS, CONTACT_INFO } from './constants';
import { motion, Variants } from 'framer-motion';
import { ArrowDown, Mail, Send } from 'lucide-react';

const App: React.FC = () => {
  // Animation variants
  const slideFromLeft: Variants = {
    hidden: { x: -100, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const slideFromRight: Variants = {
    hidden: { x: 100, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-white text-black selection:bg-[#F3E8FD] selection:text-black font-sans overflow-x-hidden">
      <Navigation />
      
      {/* Global Background Effect */}
      <ParticleBackground />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Interactive Dots Background Layer */}
        <PhysicsHero />
        
        {/* Foreground Content */}
        <div className="relative z-20 text-center px-4 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xl md:text-2xl font-bold text-black mb-6 uppercase tracking-[0.2em]">
              {HERO_TEXT.greeting}
            </h2>
            <h1 className="text-[12vw] leading-[0.9] font-bold tracking-tighter text-black mb-8 mix-blend-color-burn">
              {HERO_TEXT.name}
            </h1>
            <p className="text-2xl md:text-4xl text-black max-w-3xl mx-auto font-medium leading-tight">
              {HERO_TEXT.role} <br />
              <span className="text-gray-500 mt-2 block font-normal">
                {HERO_TEXT.description}
              </span>
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 z-20 mix-blend-difference"
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="text-black w-10 h-10" strokeWidth={3} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 md:px-12 bg-white relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24">
             <motion.div
               initial="hidden"
               whileInView="visible"
               viewport={{ once: false, amount: 0.3 }} // Re-animates when scrolling up/down
               variants={slideFromLeft}
             >
                <h2 className="text-6xl md:text-8xl font-bold mb-8 leading-[0.9] tracking-tighter">
                  DEFYING<br />
                  <span className="text-[#1967D2]">GRAVITY.</span>
                </h2>
             </motion.div>
             <motion.div
               className="flex flex-col justify-center"
               initial="hidden"
               whileInView="visible"
               viewport={{ once: false, amount: 0.3 }}
               variants={slideFromRight}
             >
                <p className="text-2xl md:text-3xl font-medium leading-normal mb-8">
                  Men Akbarali, 25 yoshdaman. Men kod yozmayman, men raqamli ekotizimlarni yarataman.
                </p>
                <div className="h-1 w-24 bg-black mb-8"></div>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                   Dasturlash va Marketing chorrahasida turib, men oddiy g'oyalarni tortishish kuchiga ega bo'lgan kuchli brendlarga aylantiraman. 
                   Sun'iy intellekt men uchun shunchaki vosita emas, u mening ijodiy hamkorim.
                </p>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 md:px-12 bg-white relative z-20">
        <div className="max-w-7xl mx-auto">
           <div className="mb-24">
              <motion.h2 
                className="text-6xl md:text-8xl font-bold text-black tracking-tighter"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                variants={slideFromLeft}
              >
                SELECTED<br/>WORK
              </motion.h2>
           </div>
           
           <div className="flex flex-col gap-12">
             {PROJECTS.map((project, index) => (
               <ProjectCard key={project.id} project={project} index={index} />
             ))}
           </div>
        </div>
      </section>

      {/* Blog Section */}
      <BlogSection />

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4 md:px-12 bg-[#F8F9FA] text-black relative z-20">
        
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-[10vw] font-bold leading-none mb-12 tracking-tighter"
          >
            LET'S TALK
          </motion.h2>
          
          <motion.div 
            className="flex flex-col md:flex-row justify-center items-center gap-6 mb-24"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-3 bg-black text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-[#1967D2] transition-colors shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
              <Mail size={24} />
              EMAIL ME
            </a>
            <a href={`https://t.me/${CONTACT_INFO.telegram.replace('@', '')}`} className="flex items-center gap-3 bg-white border-2 border-black text-black px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-100 transition-colors shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <Send size={24} />
              TELEGRAM
            </a>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left pt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.4 }}
          >
             <div>
                <h4 className="font-bold text-gray-500 mb-4 uppercase tracking-wider">Socials</h4>
                <ul className="space-y-2 font-bold text-xl">
                   <li><a href="#" className="hover:text-[#1967D2]">Instagram</a></li>
                   <li><a href="#" className="hover:text-[#1967D2]">LinkedIn</a></li>
                   <li><a href="#" className="hover:text-[#1967D2]">Github</a></li>
                </ul>
             </div>
             <div>
                <h4 className="font-bold text-gray-500 mb-4 uppercase tracking-wider">Contact</h4>
                <ul className="space-y-2 font-bold text-xl">
                   <li>{CONTACT_INFO.email}</li>
                   <li>{CONTACT_INFO.phone}</li>
                </ul>
             </div>
             <div>
                <h4 className="font-bold text-gray-500 mb-4 uppercase tracking-wider">Location</h4>
                <p className="font-bold text-xl">Tashkent, Uzbekistan</p>
             </div>
          </motion.div>
        </div>
        
        <div className="mt-24 text-center">
           <h1 className="text-[15vw] font-bold text-gray-100 leading-none select-none pointer-events-none">
             AKBARALI
           </h1>
        </div>
      </section>
    </div>
  );
};

export default App;