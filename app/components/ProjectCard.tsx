"use client";
import React from 'react';

type Project = { title: string; description: string; url?: string; image?: string };

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <article className="project">
      <div className="thumb" aria-hidden style={{display: 'block'}} />
      <h3>{project.title}</h3>
      <p className="meta">{project.description}</p>
      <div style={{marginTop: '0.75rem', display: 'flex', gap: '0.5rem'}}>
        <button className="btn" onClick={() => onOpen(project)}>Details</button>
        {project.url && <a className="btn ghost" href={project.url}>Live</a>}
      </div>
    </article>
  );
}
