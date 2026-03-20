import { useRef } from 'react';
import { useMemory } from '../context/MemoryContext';
import styles from './Timeline.module.css';

export default function Timeline() {
  const { memories, openLightbox } = useMemory();
  const trackRef = useRef(null);

  if (memories.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.label}>Memory Timeline</div>
        <div className={styles.track} ref={trackRef}>
          {memories.map((m) => {
            const yearMatch = (m.date || '').match(/\d{4}/);
            return (
              <div
                key={m.id}
                className={styles.thumb}
                onClick={() => openLightbox(m.id)}
                title={m.caption || m.date || 'A memory'}
              >
                {m.type === "video" ? (
                  <video src={m.file} muted preload="metadata" className={styles.thumbMedia} />
                ) : (
                  <img src={m.file} alt={m.caption || ''} className={styles.thumbMedia} />
                )}
                {yearMatch && <div className={styles.yearBadge}>{yearMatch[0]}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
