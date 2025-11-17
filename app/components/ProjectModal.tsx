"use client";
import React from 'react';

export default function ProjectModal({ project, onClose }: { project: any; onClose: () => void }) {
  React.useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 style={{marginTop:0}}>{project.title}</h3>
        <p className="meta">{project.description}</p>
        <div style={{marginTop: '1rem'}}>
          <p>Project details go here. You can describe technical stack, challenges, and links.</p>
          <div style={{marginTop: '1rem', display: 'flex', gap: '0.5rem'}}>
            {project.url && <a className="btn" href={project.url}>Open</a>}
            <button className="btn ghost" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
