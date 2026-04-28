import React from 'react';
import Service from './Service';

const services = [
  { name: 'Spa', image: 'https://cdn-icons-png.flaticon.com/512/2965/2965567.png' },
  { name: 'Restaurant', image: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png' },
  { name: 'Wi-Fi', image: 'https://cdn-icons-png.flaticon.com/512/483/483947.png' },
  { name: 'Piscine', image: 'https://cdn-icons-png.flaticon.com/512/727/727803.png' },
  { name: 'Parking', image: 'https://cdn-icons-png.flaticon.com/512/684/684908.png' },
  { name: 'Room Service', image: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png' },
];

const Services = () => (
  <section id="services">
    <h2>Nos Services</h2>
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
      {services.map((s, i) => <Service key={i} {...s} />)}
    </div>
  </section>
);

export default Services;
