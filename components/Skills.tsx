
import React from 'react';
import SectionTitle from './SectionTitle';
import SkillCard from './SkillCard';
import { HtmlIcon } from './icons/HtmlIcon';
import { CssIcon } from './icons/CssIcon';
import { JavascriptIcon } from './icons/JavascriptIcon';
import { ReactIcon } from './icons/ReactIcon';
import { NodeIcon } from './icons/NodeIcon';
import { MongoDbIcon } from './icons/MongoDbIcon';
import { TailwindIcon } from './icons/TailwindIcon';
import { TypescriptIcon } from './icons/TypescriptIcon';

const frontendSkills = [
  { name: 'HTML', icon: <HtmlIcon /> },
  { name: 'CSS', icon: <CssIcon /> },
  { name: 'JavaScript', icon: <JavascriptIcon /> },
  { name: 'TypeScript', icon: <TypescriptIcon /> },
  { name: 'React', icon: <ReactIcon /> },
  { name: 'Tailwind CSS', icon: <TailwindIcon /> },
];

const backendSkills = [
  { name: 'Node.js', icon: <NodeIcon /> },
  { name: 'MongoDB', icon: <MongoDbIcon /> },
  // Add more backend skills here
];

const Skills: React.FC = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Skills" subtitle="My Technical Level" />
        <div className="mt-12 grid md:grid-cols-2 gap-12">
          <div className="bg-secondary p-8 rounded-lg shadow-xl">
            <h3 className="text-2xl font-bold text-center mb-8 text-accent">Frontend Developer</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {frontendSkills.map((skill) => (
                <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
              ))}
            </div>
          </div>
          <div className="bg-secondary p-8 rounded-lg shadow-xl">
            <h3 className="text-2xl font-bold text-center mb-8 text-accent">Backend Developer</h3>
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {backendSkills.map((skill) => (
                <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
