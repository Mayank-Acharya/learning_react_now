import React from 'react';

export default function About({ children }) {
  return (
    <section className="about">
      <h2>About Me</h2>
      {children}
    </section>
  );
}
