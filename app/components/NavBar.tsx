"use client";
import React from 'react';
import ThemeToggle from './ThemeToggle';

export default function NavBar() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    function onResize() {
      if (window.innerWidth > 720) setOpen(false);
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className={"nav container" + (open ? ' open' : '')} style={{position: 'relative'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
        <a href="#" style={{fontWeight: 700}}>Alex Doe</a>
      </div>

      <div className="menu" aria-hidden={open ? 'false' : 'true'}>
        <a href="#">Home</a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
      </div>

      <button
        className="mobile-toggle"
        aria-label="Toggle menu"
        onClick={() => setOpen((s) => !s)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <div style={{marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center'}}>
        <ThemeToggle />
      </div>

      {open && (
        <div className="mobile-menu fade-in">
          <a href="#" onClick={() => setOpen(false)}>Home</a>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
        </div>
      )}
    </header>
  );
}
