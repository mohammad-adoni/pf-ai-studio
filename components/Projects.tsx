
import React from 'react';
import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: "E-commerce Website",
    description: "A full-featured e-commerce platform with a modern UI, product catalog, and checkout process.",
    imageUrl: "https://picsum.photos/seed/project1/400/300",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    title: "Task Management App",
    description: "A collaborative tool to organize tasks, set deadlines, and track progress with a team.",
    imageUrl: "https://picsum.photos/seed/project2/400/300",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio to showcase my skills and projects, built with React and Framer Motion.",
    imageUrl: "https://picsum.photos/seed/project3/400/300",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    title: "Weather Dashboard",
    description: "A sleek dashboard that provides real-time weather forecasts using a third-party API.",
    imageUrl: "https://picsum.photos/seed/project4/400/300",
    githubUrl: "#",
    liveUrl: "#",
  },
];

const Projects: React.FC = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Portfolio" subtitle="Most Recent Work" />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
