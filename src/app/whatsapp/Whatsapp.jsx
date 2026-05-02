// WhatsAppFab.jsx
import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsApp.css';

export default function WhatsApp({
  phone = '+916374510754', // digits only (country code + number)
  message = 'Hello! I would like to know more about the available courses',
  visible = true, // control from parent if you want to hide on some pages
  newTab = true, // open in new tab
}) {
  if (!visible) return null;

  const encoded = encodeURIComponent(message || '');
  const href = `https://wa.me/${phone}${message ? '?text=' + encoded : ''}`;

  return (
    <a
      className="wa-fab"
      href={href}
      target={newTab ? '_blank' : '_self'}
      rel={newTab ? 'noopener noreferrer' : undefined}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp className='wa-icon' aria-hidden="true" />
    </a>
  );
}
