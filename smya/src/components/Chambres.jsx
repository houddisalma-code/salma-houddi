import React from 'react';
import Chambre from './Chambre';

const chambres = [
  {
    name: 'Suite Deluxe',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    price: '249€/nuit',
    description: 'Grande suite avec vue sur la ville, lit king size, salle de bain luxueuse.'
  },
  {
    name: 'Chambre Standard',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=400&q=80',
    price: '119€/nuit',
    description: 'Chambre confortable, lit double, salle de bain privée.'
  },
  {
    name: 'Suite Familiale',
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',
    price: '299€/nuit',
    description: 'Idéale pour les familles, deux chambres, salon, salle de bain spacieuse.'
  }
];

const Chambres = () => (
  <section id="chambres">
    <h2>Nos Chambres</h2>
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
      {chambres.map((c, i) => <Chambre key={i} {...c} />)}
    </div>
  </section>
);

export default Chambres;
