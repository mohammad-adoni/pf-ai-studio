
import React from 'react';
import SectionTitle from './SectionTitle';
import InfoCard from './InfoCard';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { HeadsetIcon } from './icons/HeadsetIcon';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="About Me" subtitle="My Introduction" />
        <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
          <div className="flex justify-center">
             <img src="https://picsum.photos/seed/about/500/500" alt="About me" className="rounded-lg shadow-xl w-full max-w-md"/>
          </div>
          <div>
            <p className="text-light/80 mb-6 text-lg">
              Frontend developer, I create web pages with UI / UX user interface, I have years of experience and many clients are happy with the projects carried out.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <InfoCard icon={<BriefcaseIcon className="w-8 h-8" />} title="Experience" subtitle="5+ Years" />
              <InfoCard icon={<CheckCircleIcon className="w-8 h-8" />} title="Completed" subtitle="48+ Projects" />
              <InfoCard icon={<HeadsetIcon className="w-8 h-8" />} title="Support" subtitle="Online 24/7" />
            </div>
             <a
                href="#contact"
                className="inline-block bg-accent text-primary font-bold py-3 px-8 rounded-lg shadow-lg shadow-accent/20 hover:bg-accent/90 transition-all duration-300"
             >
                Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
