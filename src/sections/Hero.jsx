import React from 'react';
import '../styles/sections.css';

const Hero = () => {
  return (
    <section className="hero section" id="hero">
      <article className="hero__container container grid">
        <div className="hero__data">
          <h1 className="hero__title">
            Impulsa tu Presencia Digital al <br /> Siguiente Nivel
          </h1>
          <p className="hero__description">
            Creamos experiencias digitales de alto impacto que convierten visitantes en clientes leales. Diseño moderno, rápido y optimizado para los motores de búsqueda más exigentes.
          </p>
          <a href="#contact" className="button">Empieza Ahora</a>
        </div>
        <div className="hero__content-extra">
          <p className="hero__tagline">Innovación • Velocidad • Resultados</p>
        </div>
      </article>
    </section>
  );
};

export default Hero;
