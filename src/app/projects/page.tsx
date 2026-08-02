'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { projects } from '@/data/projects';
import styles from './page.module.css';

export default function ProjectsPage() {
    return (
        <section className="section">
            <h1 className="section-title">Projects</h1>
            <p className={styles.subtitle}>Things I&apos;ve built and shipped</p>

            <div className={styles.grid}>
                {projects.map((project, i) => (
                    <motion.div
                        key={project.id}
                        className={`glass ${styles.card}`}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.12, duration: 0.5, ease: 'easeOut' }}
                        whileHover={{ y: -6, transition: { duration: 0.2 } }}
                    >
                        <div className={styles.cardTop}>
                            <h2 className={styles.projectTitle}>{project.title}</h2>
                            <div className={styles.techBadges}>
                                {project.technologies.map((tech) => (
                                    <span key={tech} className={styles.badge}>{tech}</span>
                                ))}
                            </div>
                        </div>
                        <p className={styles.description}>{project.description}</p>
                        <div className={styles.links}>
                            {project.githubUrl && (
                                <Link
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`btn-aero ${styles.linkBtn}`}
                                >
                                    GitHub ↗
                                </Link>
                            )}
                            {project.liveUrl && (
                                <Link
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`btn-aero ${styles.linkBtn}`}
                                >
                                    Live Demo ↗
                                </Link>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
