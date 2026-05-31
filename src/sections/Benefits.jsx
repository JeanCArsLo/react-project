import React from 'react';
import { BENEFITS } from '../constants/siteData';
import '../styles/sections.css';

const Benefits = () => {
  return (
    <section className="benefits section" id="benefits">
      <h2 className="section__title">Nuestros Pilares</h2>
      <div className="benefits__container container grid">
        {BENEFITS.map((benefit, index) => (
          <article key={index} className="benefits__card">
            <h3 className="benefits__subtitle">{benefit.title}</h3>
            <p className="benefits__description">{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Benefits;
