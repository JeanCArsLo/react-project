import React from 'react';
import '../styles/sections.css';

const Notification = ({ show, message }) => {
  return (
    <div className={`notification ${show ? 'show-notification' : ''}`} id="notification">
      <div className="notification__content">
        <span className="notification__icon">✔</span>
        <p className="notification__message">{message}</p>
      </div>
    </div>
  );
};

export default Notification;
