import React from 'react';

export default function Contact({ email, phone }) {
  return (
    <section className="contact">
      <h2>Contact</h2>
      <ul>
        <li>Email: <a href={`mailto:${email}`}>{email}</a></li>
        <li>Phone: {phone}</li>
      </ul>
    </section>
  );
}
