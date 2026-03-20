import { useState, useEffect } from 'react';
import styles from './CaptionModal.module.css';

const EMOTIONS = [
  { value: 'love', label: '❤️ Love' },
  { value: 'laughter', label: '😂 Laughter' },
  { value: 'sad', label: '😢 Bittersweet' },
  { value: 'surprise', label: '😮 Surprise' },
  { value: 'adventure', label: '🌿 Adventure' },
  { value: 'milestone', label: '✨ Milestone' },
];

export default function CaptionModal({ file, defaultEmotion, onSave, onSkip }) {
  const [caption, setCaption] = useState('');
  const [date, setDate] = useState('');
  const [emotion, setEmotion] = useState(defaultEmotion || '');

  useEffect(() => {
    setCaption(''); setDate(''); setEmotion(defaultEmotion || '');
  }, [file, defaultEmotion]);

  if (!file) return null;

  const handleSave = () => onSave({ caption, date, emotion });
  const handleSkip = () => onSkip();

  return (
    <div className={styles.backdrop} onClick={(e) => e.target === e.currentTarget && onSkip()}>
      <div className={styles.modal}>
        <h3>Tell this memory's story</h3>
        <input
          type="text"
          placeholder="A caption for this moment…"
          value={caption}
          onChange={e => setCaption(e.target.value)}
          autoFocus
        />
        <input
          type="text"
          placeholder="When was this? (e.g. Summer 2018)"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
        <select value={emotion} onChange={e => setEmotion(e.target.value)}>
          <option value="">Choose an emotion…</option>
          {EMOTIONS.map(em => (
            <option key={em.value} value={em.value}>{em.label}</option>
          ))}
        </select>
        <div className={styles.actions}>
          <button className={styles.ghost} onClick={handleSkip}>Skip</button>
          <button className={styles.primary} onClick={handleSave}>Save Memory</button>
        </div>
      </div>
    </div>
  );
}
