import { useEffect } from 'react';
import { useMemory, EMOTION_EMOJI } from '../context/MemoryContext';
import styles from './Lightbox.module.css';

export default function Lightbox() {
  const { memories, lightboxIndex, closeLightbox, prevLightbox, nextLightbox } = useMemory();

  const isOpen = lightboxIndex !== null;
  const memory = isOpen ? memories[lightboxIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeLightbox, prevLightbox, nextLightbox]);

  if (!isOpen || !memory) return null;

  const emoji = memory.emotion ? EMOTION_EMOJI[memory.emotion] + ' ' : '';
  const isVideo = memory.type === 'video';

  return (
    <div className={styles.backdrop} onClick={(e) => e.target === e.currentTarget && closeLightbox()}>
      <button className={styles.close} onClick={closeLightbox}>✕</button>

      {memories.length > 1 && (
        <>
          <button className={`${styles.nav} ${styles.prev}`} onClick={prevLightbox}>‹</button>
          <button className={`${styles.nav} ${styles.next}`} onClick={nextLightbox}>›</button>
        </>
      )}

      <div className={styles.content}>
        {isVideo ? (
          <video key={memory.id} src={memory.file} controls autoPlay className={styles.media} />
        ) : (
          <img key={memory.id} src={memory.file} alt={memory.caption || 'Memory'} className={styles.media} />
        )}

        <div className={styles.caption}>
          {memory.caption && <h4>"{memory.caption}"</h4>}
          {memory.note && <p className={styles.note}>{memory.note}</p>}
          <p className={styles.meta}>{emoji}{memory.date || 'A memory'}</p>
        </div>
      </div>

      <div className={styles.counter}>
        {lightboxIndex + 1} / {memories.length}
      </div>
    </div>
  );
}
