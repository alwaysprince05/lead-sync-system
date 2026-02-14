import React from 'react';
import styles from './Loader.module.css';

const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.loader}>
        <div className={styles.spinner}></div>
        <p className={styles.message}>{message}</p>
      </div>
    </div>
  );
};

export default Loader;
