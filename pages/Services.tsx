
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen">
      {/* Intro Header */}
      <section className="relative py-24 px-6 lg:px-8 border-b border-gray-200 dark:border-white/5 bg-surface-light dark:bg-background-dark overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 hidden lg:block -skew-x-12 transform translate-x-20"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Our Expertise</span>
            <h1 className="font-display text-5xl md:text-7xl text-background-dark dark:text-white mb-8 leading-tight">
              Crafting Visions into <span className="italic text-primary">Reality</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 font-serif leading-relaxed">
              At CreateX Architects, we offer a comprehensive suite of architectural and construction services tailored to bring your boldest dreams to life.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 lg:px-8 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((s) => (
              <div key={s.id} className="group relative bg-white dark:bg-surface-dark p-12 hover:-translate-y-2 transition-all duration-500 border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                <div className="mb-10 text-primary opacity-80 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-6xl font-light">{s.icon}</span>
                </div>
                <h3 className="font-display text-2xl text-background-dark dark:text-white mb-4 group-hover:text-primary transition-colors">{s.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-8">
                  {s.description}
                </p>
                <button className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-background-dark dark:text-white group-hover:text-primary transition-colors">
                  Learn More <span className="material-icons text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - FIXED OVERLAP */}
      <section className="py-24 px-6 lg:px-8 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Title Area - Sticky only on Desktop */}
          <div className="lg:col-span-4 h-fit lg:sticky lg:top-32 space-y-8">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">How We Work</span>
              <h2 className="font-display text-4xl md:text-5xl text-background-dark dark:text-white leading-tight">
                The Create<span className="text-primary italic">X</span> Process
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 font-light text-lg leading-relaxed">
              Our methodology is rooted in collaboration and precision. We guide you through every phase with transparency and expert insight.
            </p>
            <div className="pt-4">
              <button className="px-10 py-4 border border-background-dark dark:border-primary/50 text-background-dark dark:text-white font-bold uppercase tracking-widest text-xs hover:bg-background-dark hover:text-white dark:hover:bg-primary dark:hover:text-background-dark transition-all duration-300">
                Start Your Project
              </button>
            </div>
          </div>

          {/* Steps Area */}
          <div className="lg:col-span-8 space-y-12 md:space-y-16">
            {[
              { 
                num: '01', 
                title: 'Consultation & Concept', 
                text: 'We begin by listening. Understanding your needs, budget, and site constraints is crucial to forming the initial design concept. This stage establishes the project roadmap.' 
              },
              { 
                num: '02', 
                title: 'Design Development', 
                text: 'Refining the concept into detailed plans, selecting premium materials, and integrating advanced engineering systems to ensure a buildable, sustainable design.' 
              },
              { 
                num: '03', 
                title: 'Construction & Execution', 
                text: 'Managing the build process with rigorous oversight, expert craftsmanship, and constant communication to ensure the final result matches your vision perfectly.' 
              },
            ].map((p, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-6 md:gap-10 group bg-gray-50 dark:bg-surface-dark/30 p-8 md:p-10 rounded-2xl border border-transparent hover:border-primary/20 transition-all duration-500">
                <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full border border-primary/20 bg-primary/5 text-primary font-display font-bold text-2xl md:text-3xl group-hover:bg-primary group-hover:text-background-dark transition-all duration-500 shadow-lg shadow-primary/5">
                  {p.num}
                </div>
                <div className="flex-grow">
                  <h4 className="font-display text-2xl md:text-3xl text-background-dark dark:text-white mb-4 group-hover:text-primary transition-colors duration-300">{p.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base md:text-lg font-light">
                    {p.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Background Element */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      </section>
    </div>
  );
};

export default Services;
