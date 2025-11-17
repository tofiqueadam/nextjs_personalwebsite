"use client";
import React from 'react';

export default function AboutSection() {
  return (
    <section className="container about" id="about">
      <h2>About Me</h2>
      <p>
        I'm a frontend engineer who cares about accessibility, performance, and
        clean code. I enjoy building user interfaces with React and Next.js.
      </p>
      <p>
        When I'm not coding I like hiking, photography and contributing to open
        source.
      </p>
      <div style={{marginTop: '1rem'}}>
        <h3>Contact</h3>
        <p>If you'd like to work together, send me a message:</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget as HTMLFormElement & {elements: any};
          const name = f.elements.name.value || '';
          const email = f.elements.email.value || '';
          const message = f.elements.message.value || '';
          const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
          window.location.href = `mailto:hello@example.com?subject=Contact from ${name}&body=${body}`;
        }}>
          <div style={{display: 'grid', gap: '0.5rem', maxWidth: 560}}>
            <input name="name" placeholder="Your name" />
            <input name="email" placeholder="Your email" />
            <textarea name="message" placeholder="Message" rows={4} />
            <div style={{display: 'flex', gap: '0.5rem'}}>
              <button className="btn" type="submit">Send</button>
              <a className="btn ghost" href="mailto:hello@example.com">Email me</a>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
