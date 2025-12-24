
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen relative">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          alt="Abstract Architecture" 
          className="w-full h-full object-cover opacity-10 dark:opacity-5" 
          src="https://picsum.photos/seed/contact/1920/1080" 
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background-light/95 via-background-light/80 to-background-light/95 dark:from-background-dark/95 dark:via-background-dark/80 dark:to-background-dark/95"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 mt-12 py-20">
        <div className="mb-24 text-center md:text-left">
          <h1 className="font-display text-5xl md:text-8xl text-background-dark dark:text-white font-medium mb-6">
            Let's Start <br/> <span className="text-primary italic">Creating</span>.
          </h1>
          <p className="font-serif text-2xl text-gray-600 dark:text-gray-400 max-w-2xl italic">
            Ready to bring your vision to life? Contact our team for consultations or project inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-10">
              <div className="flex group">
                <div className="flex-shrink-0 mr-8 w-16 h-16 flex items-center justify-center rounded-full border border-primary/20 text-primary group-hover:bg-primary group-hover:text-background-dark transition-all duration-300">
                  <span className="material-icons text-3xl">location_on</span>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2">Our Studio</h3>
                  <p className="font-display text-2xl text-gray-800 dark:text-gray-200">
                    10 Hudson Yards, Suite 23<br/>New York, NY 10001
                  </p>
                </div>
              </div>
              <div className="flex group">
                <div className="flex-shrink-0 mr-8 w-16 h-16 flex items-center justify-center rounded-full border border-primary/20 text-primary group-hover:bg-primary group-hover:text-background-dark transition-all duration-300">
                  <span className="material-icons text-3xl">email</span>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2">Email Us</h3>
                  <a className="font-display text-2xl text-gray-800 dark:text-gray-200 hover:text-primary transition-colors" href="mailto:hello@createx.com">
                    hello@createx.com
                  </a>
                </div>
              </div>
              <div className="flex group">
                <div className="flex-shrink-0 mr-8 w-16 h-16 flex items-center justify-center rounded-full border border-primary/20 text-primary group-hover:bg-primary group-hover:text-background-dark transition-all duration-300">
                  <span className="material-icons text-3xl">call</span>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2">Call Us</h3>
                  <p className="font-display text-2xl text-gray-800 dark:text-gray-200">
                    +1 (212) 555-0199
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-80 rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 relative grayscale hover:grayscale-0 transition-all duration-1000">
              <iframe 
                className="w-full h-full border-0"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.349605342375!2d-74.00262432427513!3d40.75436213498964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259ae15b2ad8b%3A0x772fc4660e9640b3!2s10%20Hudson%20Yards!5e0!3m2!1sen!2sus!4v1698765432100!5m2!1sen!2sus"
                allowFullScreen={true} 
                loading="lazy"
                title="Map"
              ></iframe>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 p-12 md:p-16 rounded-3xl shadow-2xl">
              <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="relative group">
                    <input type="text" id="fname" className="peer w-full bg-transparent border-0 border-b-2 border-gray-200 dark:border-gray-700 focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 text-lg" placeholder=" " />
                    <label htmlFor="fname" className="absolute left-3 top-3 text-gray-400 text-sm uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-3 peer-focus:-top-6 peer-focus:text-primary peer-focus:text-xs">First Name</label>
                  </div>
                  <div className="relative group">
                    <input type="text" id="lname" className="peer w-full bg-transparent border-0 border-b-2 border-gray-200 dark:border-gray-700 focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 text-lg" placeholder=" " />
                    <label htmlFor="lname" className="absolute left-3 top-3 text-gray-400 text-sm uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-3 peer-focus:-top-6 peer-focus:text-primary peer-focus:text-xs">Last Name</label>
                  </div>
                </div>
                <div className="relative group">
                  <input type="email" id="email" className="peer w-full bg-transparent border-0 border-b-2 border-gray-200 dark:border-gray-700 focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 text-lg" placeholder=" " />
                  <label htmlFor="email" className="absolute left-3 top-3 text-gray-400 text-sm uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-3 peer-focus:-top-6 peer-focus:text-primary peer-focus:text-xs">Email Address</label>
                </div>
                <div className="relative group">
                  <select className="w-full bg-transparent border-0 border-b-2 border-gray-200 dark:border-gray-700 focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 text-lg text-gray-500">
                    <option>General Inquiry</option>
                    <option>Project Consultation</option>
                    <option>Career Opportunity</option>
                  </select>
                </div>
                <div className="relative group">
                  <textarea id="msg" rows={4} className="peer w-full bg-transparent border-0 border-b-2 border-gray-200 dark:border-gray-700 focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 text-lg resize-none" placeholder=" "></textarea>
                  <label htmlFor="msg" className="absolute left-3 top-3 text-gray-400 text-sm uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-3 peer-focus:-top-6 peer-focus:text-primary peer-focus:text-xs">Your Message</label>
                </div>
                <button type="submit" className="w-full py-5 bg-background-dark dark:bg-primary text-white dark:text-background-dark font-bold uppercase tracking-widest text-sm hover:bg-gray-800 dark:hover:bg-white transition-all shadow-xl">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
