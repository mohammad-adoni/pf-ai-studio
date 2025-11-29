
import React from 'react';
import { GithubIcon } from './icons/GithubIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, imageUrl, githubUrl, liveUrl }) => {
  return (
    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-secondary">
      <img src={imageUrl} alt={title} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <h3 className="text-2xl font-bold text-light mb-2 text-center">{title}</h3>
        <p className="text-light/90 text-center mb-4">{description}</p>
        <div className="flex space-x-4">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="bg-accent text-primary p-3 rounded-full hover:bg-light transition-colors duration-300">
            <GithubIcon className="w-6 h-6" />
          </a>
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="bg-accent text-primary p-3 rounded-full hover:bg-light transition-colors duration-300">
            <ExternalLinkIcon className="w-6 h-6" />
          </a>
        </div>
      </div>
       <div className="p-4 group-hover:opacity-0 transition-opacity duration-300">
          <h3 className="text-xl font-bold text-light">{title}</h3>
      </div>
    </div>
  );
};

export default ProjectCard;
