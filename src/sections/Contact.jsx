import React, { useState } from 'react';
import { useForm } from '../hooks/useForm';
import Notification from '../components/Notification';
import '../styles/sections.css';

const Contact = () => {
  const [showNotification, setShowNotification] = useState(false);

  const validate = (values) => {
    let errors = {};
    if (!values.name || values.name.trim().length < 3) {
      errors.name = 'El nombre debe tener al menos 3 caracteres.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email || !emailRegex.test(values.email)) {
      errors.email = 'Introduce un correo electrónico válido.';
    }
    if (!values.phone || values.phone.trim().length < 9) {
      errors.phone = 'El teléfono debe tener al menos 9 dígitos.';
    }
    if (!values.projectType) {
      errors.projectType = 'Por favor, selecciona un tipo de proyecto.';
    }
    if (!values.password || values.password.length < 6) {
      errors.password = 'El código PIN debe tener al menos 6 caracteres.';
    }
    return errors;
  };

  const handleSuccess = () => {
    setShowNotification(true);
    setTimeout(() => {
      window.location.reload();
    }, 2000);
  };

  const { values, errors, isSubmitting, handleChange, handleSubmit } = useForm(
    { name: '', email: '', phone: '', projectType: '', password: '' },
    validate,
    handleSuccess
  );

  return (
    <section className="contact section" id="contact">
      <h2 className="section__title">Contáctanos</h2>
      <div className="contact__container container">
        <form onSubmit={handleSubmit} className="contact__form" id="contact-form" noValidate>
          <div className="contact__group">
            <div className="contact__box">
              <label htmlFor="name" className="contact__label">Nombre Completo</label>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Escribe tu nombre completo"
                className={`contact__input ${errors.name ? 'invalid' : ''}`}
                value={values.name}
                onChange={handleChange}
                required
              />
              {errors.name && <span className="contact__error">{errors.name}</span>}
            </div>
            
            <div className="contact__box">
              <label htmlFor="email" className="contact__label">Correo Electrónico</label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Escribe tu correo electrónico"
                className={`contact__input ${errors.email ? 'invalid' : ''}`}
                value={values.email}
                onChange={handleChange}
                required
              />
              {errors.email && <span className="contact__error">{errors.email}</span>}
            </div>
          </div>

          <div className="contact__group">
            <div className="contact__box">
              <label htmlFor="phone" className="contact__label">Teléfono</label>
              <input
                type="tel"
                name="phone"
                id="phone"
                placeholder="+593 00 000 0000"
                className={`contact__input ${errors.phone ? 'invalid' : ''}`}
                value={values.phone}
                onChange={handleChange}
                inputMode="numeric"
                pattern="[0-9+ ]*"
                required
              />
              {errors.phone && <span className="contact__error">{errors.phone}</span>}
            </div>

            <div className="contact__box">
              <label htmlFor="projectType" className="contact__label">Tipo de Proyecto</label>
              <select
                name="projectType"
                id="projectType"
                className={`contact__input ${errors.projectType ? 'invalid' : ''}`}
                value={values.projectType}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Selecciona una opción</option>
                <option value="web">Desarrollo Web</option>
                <option value="ui">Diseño UI/UX</option>
                <option value="seo">Optimización SEO</option>
              </select>
              {errors.projectType && <span className="contact__error">{errors.projectType}</span>}
            </div>
          </div>

          <div className="contact__box">
            <label htmlFor="password" class="contact__label">Código de Seguridad (PIN Personal)</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Mínimo 6 caracteres"
              className={`contact__input ${errors.password ? 'invalid' : ''}`}
              value={values.password}
              onChange={handleChange}
              required
            />
            {errors.password && <span className="contact__error">{errors.password}</span>}
          </div>

          <button
            type="submit"
            className="button contact__button"
            disabled={isSubmitting}
            style={isSubmitting ? { opacity: 0.5 } : {}}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
          </button>
        </form>
      </div>

      <Notification
        show={showNotification}
        message="¡Mensaje enviado con éxito! Recargando..."
      />
    </section>
  );
};

export default Contact;
