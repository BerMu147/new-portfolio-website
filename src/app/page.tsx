'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { skills } from '@/data/skills';
import styles from './page.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: 'easeOut' },
  }),
};

export default function Home() {
  return (
    <section className={`section ${styles.hero}`}>
      {/* Profile card */}
      <motion.div
        className={`glass ${styles.profileCard}`}
        initial="hidden"
        animate="visible"
        custom={0}
        variants={fadeUp}
      >
        <div className={styles.avatarWrapper}>
          <Image
            src="/berinmujcinovic.jpg"
            alt="Berin Mujčinović"
            width={140}
            height={140}
            className={styles.avatar}
            priority
          />
          <div className={styles.avatarGlow} />
        </div>

        <div className={styles.identity}>
          <h1 className={styles.name}>Berin Mujčinović</h1>
          <p className={styles.title}>IT Systems Engineer</p>
        </div>
      </motion.div>

      {/* Bio */}
      <motion.div
        className={`glass ${styles.bioCard}`}
        initial="hidden"
        animate="visible"
        custom={1}
        variants={fadeUp}
      >
        <h2 className="section-title">Who am I?</h2>
        <div className={styles.bioContainer}>
          <p className={styles.bio}>
            A 28-year-old adeptive explorer of the unknown. Dilligent ally. Destiny challenger. Risk taker. Overcomer.
          </p>
          <p className={styles.bio}>
            In the vast cosmic tapestry of life, charting course through the celestial realms of possibilities. A proficient operator and dedicated team player, navigating the cosmic waves with courage, seeking the unknown and exploring the uncharted corners of existence. Once held the helm as the leader of a dynamic society, embodying a strong protagonist character in the cosmic saga.
          </p>
          <p className={styles.bio}>
            Driven by an desire to help others succeed on their own cosmic paths. Extend a cosmic hand to fellow travelers, sharing wisdom gleaned from the cosmic tapestry of experiences. Together, we traverse the galaxies of challenges, finding joy, satisfaction, happiness, and the pure essence of cosmic existence.
          </p>
          <p className={styles.bio}>
            In the cosmic ballet of life, dancing to the rhythm of my own journey, embracing the cosmic winds that propel me toward new horizons. Let's join as we embark on a space adventure, where every twist and turn unfolds a celestial story worth exploring.
          </p>
        </div>
        <Link
          href="https://cv-berin-mujcinovic.tiiny.site"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-aero"
        >
          View my CV ↗
        </Link>
      </motion.div>

      {/* Skills */}
      <motion.div
        className={`glass ${styles.skillsCard}`}
        initial="hidden"
        animate="visible"
        custom={2}
        variants={fadeUp}
      >
        <h2 className="section-title">Skills</h2>
        <div className={styles.skillsGrid}>
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              className={styles.skillItem}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.04, duration: 0.35 }}
              title={skill.name}
            >
              <i className={`${skill.icon} ${styles.skillIcon}`} />
              <span className={styles.skillLabel}>{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
