"use client";
import React from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

type Project = {
  title: string;
  description: string;
  url?: string;
};

const SAMPLE_PROJECTS: Project[] = [
  {
    title: 'Portfolio Site',
    description: 'A minimal portfolio built with Next.js and TypeScript.',
    url: '#'
  },
  {
    title: 'Task Manager',
    description: 'A small task app with local persistence and responsive UI.',
    url: '#'
  },
  {
    title: 'Open Source Lib',
    description: 'A tiny utility library published to npm.',
    url: '#'
  }
];

export default function Projects() {
  const [openProject, setOpenProject] = React.useState<Project | null>(null);

  return (
    <section id="projects" className="container">
      <h2>Projects</h2>
      <div className="projects">
        {SAMPLE_PROJECTS.map((p) => (
          <ProjectCard key={p.title} project={p} onOpen={(proj) => setOpenProject(proj)} />
        ))}
      </div>

      {openProject && (
        <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </section>
  );
}
