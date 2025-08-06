import React from 'react';
import servicesData from '../../data/services';
import ServiceCard from './ServiceCard';
import './ServicesSection.css';

const ServicesSection = () => {
  return (
    <section className="section services-section">
      <div className="container">
        <h2 className="section-title">Healthcare Services</h2>
        
        <div className="services-grid">
          {servicesData.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;