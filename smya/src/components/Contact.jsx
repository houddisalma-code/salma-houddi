import React from 'react';

const Contact = () => (
  <section id="contact" style={{ padding: '2rem 0', textAlign: 'center' }}>
    <h2>Contact</h2>
    <p>12 Rue de Rivoli, 75001 Paris</p>
    <p>Email: contact@hotellumiere.com</p>
    <p>Tél: +33 1 44 60 34 56</p>
    <form style={{ maxWidth: 400, margin: '0 auto' }}>
      <input type="text" placeholder="Nom" style={{ width: '100%', marginBottom: 8 }} /><br />
      <input type="email" placeholder="Email" style={{ width: '100%', marginBottom: 8 }} /><br />
      <textarea placeholder="Message" style={{ width: '100%', marginBottom: 8 }} /><br />
      <button type="submit">Envoyer</button>
    </form>
  </section>
);

export default Contact;
