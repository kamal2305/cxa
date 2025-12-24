
import React, { useState } from 'react';
import { PROJECTS } from '../constants';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Urban'];

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="pt-24 min-h-screen">
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-24 flex flex-col items-center text-center">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4">Selected Works</span>
          <h1 className="font-display text-5xl md:text-8xl text-background-dark dark:text-white mb-8">
            Our <span className="text-primary italic">Portfolio</span>
          </h1>
          <div className="w-24 h-px bg-primary/30 mb-8"></div>
          <p className="font-serif text-xl text-gray-600 dark:text-gray-400 max-w-2xl italic">
            Exploring the boundaries between function and form. Each project is a testament to our commitment to timeless design.
          </p>
          
          {/* Filters */}
          <div className="mt-16 flex flex-wrap justify-center gap-6 md:gap-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs font-bold uppercase tracking-widest transition-all pb-2 border-b-2 ${
                  filter === cat 
                    ? 'text-primary border-primary' 
                    : 'text-gray-400 border-transparent hover:text-primary hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProjects.map((p, idx) => (
            <div 
              key={p.id} 
              className={`group relative overflow-hidden h-[500px] cursor-pointer shadow-xl ${
                idx % 4 === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <img 
                src={p.imageUrl} 
                alt={p.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-background-dark/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {p.category}
                </span>
                <h3 className="font-display text-3xl text-white mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  {p.title}
                </h3>
                <p className="text-gray-300 font-light translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                  {p.description}
                </p>
                <div className="mt-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-300">
                  <button className="px-6 py-2 border border-primary text-primary text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:text-background-dark transition-colors">
                    View Project
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <button className="flex items-center gap-3 px-12 py-5 border border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-all">
            Load More Projects <span className="material-icons">expand_more</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
