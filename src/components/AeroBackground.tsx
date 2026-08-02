'use client';

import React, { useEffect, useRef } from 'react';
import styles from './AeroBackground.module.css';

export default function AeroBackground() {
    return (
        <div className={styles.bg} aria-hidden="true">
            <div className={`${styles.orb} ${styles.orb1}`} />
            <div className={`${styles.orb} ${styles.orb2}`} />
            <div className={`${styles.orb} ${styles.orb3}`} />
            <div className={`${styles.orb} ${styles.orb4}`} />
            <div className={styles.shimmer} />
        </div>
    );
}
