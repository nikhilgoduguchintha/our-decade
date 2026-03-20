import { useRef } from "react";
import {
  useMemory,
  EMOTION_COLORS,
  EMOTION_EMOJI,
} from "../context/MemoryContext";
import styles from "./MemoryCard.module.css";

export default function MemoryCard({ memory, index, flip }) {
  const { openLightbox } = useMemory();
  const videoRef = useRef(null);
  const isVideo = memory.type === "video";
  const color = EMOTION_COLORS[memory.emotion] || "var(--gold)";
  const emoji = EMOTION_EMOJI[memory.emotion] || "";

  return (
    <div
      className={`${styles.row} ${flip ? styles.flip : ""}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Photo side */}
      <div
        className={styles.photoSide}
        onClick={() => openLightbox(memory.id)}
        onMouseEnter={() => videoRef.current?.play()}
        onMouseLeave={() => {
          if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
          }
        }}
      >
        <div className={styles.photoWrap}>
          {isVideo ? (
            <video
              ref={videoRef}
              src={memory.file}
              muted
              loop
              preload="metadata"
              className={styles.photo}
            />
          ) : (
            <img
              src={memory.file}
              alt={memory.caption || "Memory"}
              className={styles.photo}
              loading="lazy"
            />
          )}
          {isVideo && <div className={styles.playBadge}>▶</div>}
          <div className={styles.photoOverlay}>
            <span className={styles.viewHint}>Click to view</span>
          </div>
        </div>
      </div>

      {/* Text side */}
      <div className={styles.textSide}>
        <div className={styles.textInner}>
          {memory.date && (
            <div
              className={styles.dateBadge}
              style={{ color, borderColor: color }}
            >
              {emoji} {memory.date}
            </div>
          )}
          {memory.caption && (
            <h3 className={styles.caption}>"{memory.caption}"</h3>
          )}
          {memory.note && <p className={styles.note}>{memory.note}</p>}
          <div className={styles.divider} style={{ background: color }} />
        </div>
      </div>
    </div>
  );
}
