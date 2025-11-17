import React from 'react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>Hi, I'm Alex Doe</h1>
        <p>Frontend developer building accessible and performant web apps.</p>
        <p>
          I focus on React, Next.js and TypeScript. Below are a few projects I
          worked on.
        </p>
        <div className="cta">
          <a className="btn" href="#projects">View projects</a>
          <a className="btn ghost" href="#about">About me</a>
        </div>
      </div>
    </section>
  );
}
