import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "motion/react";
import { ImageGallery3D } from "./components/ui/3d-scroll-gallery";
import { ArrowDownRight } from "lucide-react";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Maps scroll progress to hero text opacity and blur
  // From 0 to 0.4 of the page scroll, the title dissolves
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroBlur = useTransform(scrollYProgress, [0, 0.3], ["blur(0px)", "blur(20px)"]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], ["0%", "-50%"]);
  
  const bgBlurOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <main className="relative bg-[#050505] text-white w-full">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 w-full h-20 border-b border-white/10 flex items-center justify-between px-10 z-50 bg-[#050505]/50 backdrop-blur-md">
        <div className="text-2xl font-black tracking-tighter uppercase">
          jozomojo<span className="text-[#31b8c6]">.</span>
        </div>
        <nav className="hidden md:flex gap-12 text-[11px] font-bold uppercase tracking-[0.2em]">
          <a href="#" className="hover:text-[#31b8c6] transition-colors">Work</a>
          <a href="#" className="hover:text-[#31b8c6] transition-colors">Laboratory</a>
          <a href="#" className="hover:text-[#31b8c6] transition-colors">Manifesto</a>
          <a href="#" className="hover:text-[#31b8c6] transition-colors">Talk to us</a>
        </nav>
      </header>

      {/* Fixed 3D Background */}
      <ImageGallery3D scrollYProgress={scrollYProgress} />
      
      {/* Initial Blur Overlay over the Gallery */}
      <motion.div 
        className="fixed inset-0 z-[5] pointer-events-none backdrop-blur-[15px] bg-[#050505]/20"
        style={{ opacity: bgBlurOpacity }}
      />

      {/* 
        The scroll container for the 3D gallery
        We make it tall so the user has to scroll a lot (300vh).
      */}
      <div ref={containerRef} className="w-full h-[300vh] relative z-10 pointer-events-none">
        
        {/* Sticky Hero Section */}
        <motion.div 
          className="sticky top-0 w-full h-screen flex flex-col items-center justify-center p-8 overflow-hidden pointer-events-auto mix-blend-difference"
          style={{ 
            opacity: heroOpacity, 
            filter: heroBlur,
            y: heroY
          }}
          initial={{ opacity: 0, filter: "blur(40px)", y: "20%" }}
          animate={{ opacity: 1, filter: "blur(0px)", y: "0%" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} // smooth elegant ease
        >
          <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
            {/* The brand name */}
            <h1 className="font-display font-black text-[15vw] leading-none tracking-tighter uppercase relative select-none">
              <span className="relative block transform translate-y-[-10px]">JOZOMOJO</span>
            </h1>
            <h2 className="font-sans text-sm md:text-lg mt-6 uppercase tracking-[0.4em] font-bold text-[#31b8c6] opacity-80">
              Creative Studio / Global Influence
            </h2>
            
            <div className="mt-16 flex flex-col items-center">
              <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#31b8c6] bg-[#050505]/50 px-6 py-3 rounded-full border border-white/10 backdrop-blur-md">Scroll to play</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Normal scrollable content below the 3D gallery */}
      <div className="relative z-20 bg-[#050505] pointer-events-auto border-t border-white/10 shadow-[0_-20px_50px_rgba(0,0,0,1)]">
        
        {/* About Section */}
        <div className="w-full py-32 flex items-center justify-center p-8 md:p-16">
          <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="relative">
               <h3 className="font-display text-7xl md:text-[8rem] text-white/10 leading-none uppercase tracking-tighter select-none">
                 WHO WE<br/>ARE
               </h3>
            </div>
            <div className="space-y-8 font-sans text-lg font-light text-white/70">
              <p>
                We are <strong className="text-white font-bold">jozomojo</strong>. We don't just design; we architect visual impact on a global scale.
              </p>
              <p>
                Specializing in elegant, deep meaning, and refined creativity. Our multi-international team operates beyond borders to craft identities that demand attention.
              </p>
              <button className="border border-white/20 text-white rounded-full px-8 py-3 font-sans text-xs font-bold tracking-[0.2em] uppercase hover:border-[#31b8c6] hover:text-[#31b8c6] transition-all duration-300 shadow-[0_10px_30px_rgba(49,184,198,0)] hover:shadow-[0_10px_30px_rgba(49,184,198,0.15)] flex items-center gap-4">
                Understand Our Vision <span className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-[10px]">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Case Studies Section */}
        <div className="relative w-full bg-[#050505] text-white pt-32 pb-32 px-8 overflow-hidden z-20 pointer-events-auto">
          {/* Background text */}
          <div className="absolute top-0 left-[-5%] whitespace-nowrap overflow-hidden pointer-events-none opacity-[0.03]">
            <span className="font-display text-[20vw] leading-none tracking-tighter mix-blend-screen">CASE STUDIES / CASE STUDIES / CASE</span>
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-white/10 pb-8">
              <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tighter leading-none text-white/90">
                <span className="text-[#31b8c6]">Selected</span><br/>Works
              </h2>
              <div className="font-sans text-sm tracking-[0.2em] font-light mt-8 md:mt-0 max-w-sm text-right text-white/50 uppercase">
                Curated digital architecture and branding across multiple continents.
              </div>
            </div>

            {/* Unique layout for Case studies, elegant style */}
            <div className="flex flex-col gap-32">
              {[
                {
                  num: "01",
                  title: "NEO-TOKYO RISING",
                  desc: "A massive rebranding initiative for a tech conglomerate in Japan. We stripped away the corporate polish to reveal precision design.",
                  img: "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=2487&auto=format&fit=crop"
                },
                {
                  num: "02",
                  title: "BERLIN SOUNDSCAPES",
                  desc: "Visual identity for an underground techno festival. Utilized high-contrast refined posters plastered globally.",
                  img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop"
                },
                {
                  num: "03",
                  title: "PARISIAN AVANT-GARDE",
                  desc: "Digital platform for a luxury fashion house. Balancing elegance with sudden stark typography and artistic imagery.",
                  img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2670&auto=format&fit=crop"
                }
              ].map((work, idx) => (
                <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 group`}>
                  
                  <div className="relative w-full md:w-1/2 aspect-[4/3] bg-[#121212] overflow-hidden border border-white/5 rounded-2xl shadow-[0_40px_100px_rgba(0,0,0,0.5)] group-hover:border-[#31b8c6]/30 transition-all duration-700 ease-in-out cursor-pointer">
                     <img src={work.img} alt={work.title} className="w-full h-full object-cover group-hover:scale-105 opacity-80 group-hover:opacity-100 transition-all duration-1000" />
                     <div className="absolute top-6 left-6 text-white/50 font-sans text-xs uppercase tracking-[0.2em] font-bold">
                       CASE {work.num}
                     </div>
                  </div>
                  
                  <div className="w-full md:w-1/2 space-y-6">
                    <h3 className="font-display text-4xl md:text-6xl uppercase leading-none hover:text-[#31b8c6] transition-colors duration-300 cursor-pointer">{work.title}</h3>
                    <p className="font-sans text-lg font-light text-white/60 max-w-lg border-l border-[#31b8c6]/50 pl-6 py-2">{work.desc}</p>
                    <button className="flex items-center gap-4 text-xs tracking-[0.2em] uppercase font-bold text-white/80 hover:text-[#31b8c6] transition-colors duration-300">
                      View Project <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[10px]">→</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
        
        {/* Footer */}
        <footer className="w-full bg-[#050505] text-white pt-24 pb-12 px-8 border-t border-white/10 pointer-events-auto font-sans relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#31b8c6]/5 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16 relative z-10">
            <div className="space-y-4">
              <div className="text-4xl font-black tracking-tighter uppercase">jozomojo<span className="text-[#31b8c6]">.</span></div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/50 max-w-sm mt-4">Multi-International<br/>Design Studio</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-[10px] uppercase tracking-widest text-white/40">
              <div>
                <div className="font-bold text-white mb-2">NYC OFFICE</div>
                42nd St, New York
              </div>
              <div>
                <div className="font-bold text-white mb-2">LDN OFFICE</div>
                Shoreditch, London
              </div>
              <div>
                <div className="font-bold text-white mb-2">TYO OFFICE</div>
                Shibuya, Tokyo
              </div>
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-xs hover:border-[#31b8c6] hover:text-[#31b8c6] transition-colors cursor-pointer">IG</div>
                <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-xs hover:border-[#31b8c6] hover:text-[#31b8c6] transition-colors cursor-pointer">BE</div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
