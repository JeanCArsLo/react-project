import React from 'react';
import { ABOUT_ITEMS } from '../constants/siteData';
import '../styles/sections.css';

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="about__container container grid">
        <article className="about__data">
          <h2 className="section__title">Sobre Nosotros</h2>
          <p className="about__description">
            En NexGen, fusionamos creatividad y tecnología para resolver problemas complejos. Somos un equipo de apasionados por el desarrollo web que cree en el poder de una buena interfaz para transformar negocios.
          </p>
          <ul className="about__list">
            {ABOUT_ITEMS.map((item, index) => (
              <li key={index} className="about__item">{item}</li>
            ))}
          </ul>
        </article>
        
        <article className="about__info-box">
          <h3 className="about__subtitle">Nuestra Misión</h3>
          <p className="about__text">
            Nuestra misión es democratizar el acceso a tecnología de punta para empresas de todos los tamaños. No solo entregamos código, entregamos soluciones que impulsan el crecimiento real y sostenible en el ecosistema digital actual.
          </p>
          <p className="about__text">
            Nos especializamos en arquitecturas modernas, garantizando que tu proyecto sea escalable, seguro y extremadamente rápido.
          </p>
        </article>
      </div>
    </section>
  );
};

export default About;
