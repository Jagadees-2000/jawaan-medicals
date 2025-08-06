import React from 'react';
import './ServiceCard.css';

const ServiceCard = ({ service }) => {
  return (
    <div className="service-card">
      <div className="service-icon">
        <i className={`fas ${service.icon}`}></i>
      </div>
      <h3 className="service-name">{service.name}</h3>
      <p className="service-description">{service.description}</p>
      <div className="service-price">{service.price}</div>
      <button className="btn book-service-btn">Book Service</button>
    </div>
  );
};

export default ServiceCard;