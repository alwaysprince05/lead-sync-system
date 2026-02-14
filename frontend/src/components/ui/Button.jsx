import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, variant = 'primary', disabled = false, onClick, type = 'button', fullWidth = false }) => {
  const classNames = [
    styles.base,
    styles[variant] || styles.primary,
    disabled ? styles.disabled : '',
    fullWidth ? styles.fullWidth : ''
  ].join(' ').trim();

  return (
    <button className={classNames} disabled={disabled} onClick={onClick} type={type}>
      {children}
    </button>
  );
};

export default Button;
