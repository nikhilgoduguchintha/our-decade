import { useState } from 'react';
import styles from './Reasons.module.css';

// Nikhil — you can edit these to be personal and specific to your relationship
const reasons = [
  { emoji: '😂', text: 'The way you laugh — fully, without holding back. I live for that sound.' },
  { emoji: '🤝', text: 'Ten years of showing up for each other. That is not nothing. That is everything.' },
  { emoji: '🌿', text: 'Every adventure we went on, you were the reason it felt magical.' },
  { emoji: '🌙', text: 'The late nights when we talked about everything and nothing. Those conversations are irreplaceable.' },
  { emoji: '💪', text: 'You are stronger than this moment. You have been through hard things before — with me beside you.' },
  { emoji: '🏠', text: 'Home is not a place. For me, home has always been wherever you are.' },
  { emoji: '👁️', text: 'I see you. Not who your family wants you to be. Not who society expects. I see you.' },
  { emoji: '⏳', text: 'A decade. We did not last this long by accident. We chose this, every single day.' },
];

export default function Reasons() {
  const [revealed, setRevealed] = useState({});

  const toggle = (i) => setRevealed(prev => ({ ...prev, [i]: !prev[i] }));

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.label}>Things I never want you to forget</div>
        <p className={styles.sub}>Tap each one.</p>

        <div className={styles.grid}>
          {reasons.map((r, i) => (
            <div
              key={i}
              className={`${styles.card} ${revealed[i] ? styles.open : ''}`}
              onClick={() => toggle(i)}
            >
              <div className={styles.front}>
                <span className={styles.emoji}>{r.emoji}</span>
              </div>
              <div className={styles.back}>
                <p>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
