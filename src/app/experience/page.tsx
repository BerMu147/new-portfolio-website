'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/data/experience';
import styles from './page.module.css';

export default function ExperiencePage() {
    return (
        <section className="section">
            <h1 className="section-title">Work Experience</h1>
            <p className={styles.subtitle}>A timeline of my professional journey</p>

            <div className={styles.timeline}>
                {experiences.map((exp, i) => (
                    <motion.div
                        key={exp.id}
                        className={`glass ${styles.card}`}
                        initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15, duration: 0.5, ease: 'easeOut' }}
                    >
                        <div className={styles.cardDot} />
                        <div className={styles.cardHeader}>
                            <div>
                                <h2 className={styles.company}>{exp.company}</h2>
                                <h3 className={styles.position}>{exp.position}</h3>
                            </div>
                            <span className={styles.dates}>
                                {exp.startDate} — {exp.endDate}
                            </span>
                        </div>
                        <p className={styles.description}>{exp.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
