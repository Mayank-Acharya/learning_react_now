import React from 'react';
import './Hero.css';

export default function Hero({ avatar, name, message }) {
  return (
    <section className="hero">
      <div className="circle">
        {avatar && <img src={avatar} alt={`${name} avatar`} />}
      </div>
      <h1>{name}</h1>
      <p>{message}</p>
    </section>
  );
}
