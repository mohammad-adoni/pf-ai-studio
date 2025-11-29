
import React from 'react';
import { LinkedinIcon } from './icons/LinkedinIcon';
import { GithubIcon } from './icons/GithubIcon';
import { TwitterIcon } from './icons/TwitterIcon';
import { FacebookIcon } from './icons/FacebookIcon';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <div className="text-center md:text-left md:w-1/2">
          <h1 className="text-4xl md:text-6xl font-extrabold text-light mb-2">Hi, I'm John Doe</h1>
          <h3 className="text-2xl md:text-3xl font-bold text-accent mb-4">Frontend Developer</h3>
          <p className="text-light/80 mb-8 max-w-xl mx-auto md:mx-0">
            I'm a passionate frontend developer specializing in building exceptional digital experiences. Currently, I'm focused on building responsive web applications with React and Tailwind CSS.
          </p>
          <div className="flex justify-center md:justify-start space-x-4 mb-8">
             <a href="#" className="w-10 h-10 border-2 border-accent rounded-full text-accent flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
               <GithubIcon className="w-5 h-5" />
             </a>
             <a href="#" className="w-10 h-10 border-2 border-accent rounded-full text-accent flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
               <LinkedinIcon className="w-5 h-5" />
             </a>
             <a href="#" className="w-10 h-10 border-2 border-accent rounded-full text-accent flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
               <TwitterIcon className="w-5 h-5" />
             </a>
             <a href="#" className="w-10 h-10 border-2 border-accent rounded-full text-accent flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
               <FacebookIcon className="w-5 h-5" />
             </a>
          </div>
          <a
            href="#"
            className="inline-block bg-accent text-primary font-bold py-3 px-8 rounded-lg shadow-lg shadow-accent/20 hover:bg-accent/90 transition-all duration-300"
          >
            Download CV
          </a>
        </div>
        <div className="md:w-1/2 flex justify-center">
            <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden glow-border p-1">
                 <img src="https://picsum.photos/400/400" alt="John Doe" className="w-full h-full object-cover rounded-full" />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
