import { useMemory } from "../context/MemoryContext";
import MemoryCard from "./MemoryCard";
import styles from "./Gallery.module.css";

export default function Gallery() {
  const { memories } = useMemory();

  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <div className={styles.label}>Our Memories</div>
        <p className={styles.sub}>
          Every single one of these moments — you were happy.
          <br />
          Let yourself remember that.
        </p>
      </div>

      <div className={styles.list}>
        {memories.map((m, i) => (
          <MemoryCard key={m.id} memory={m} index={i} flip={i % 2 !== 0} />
        ))}
      </div>
    </section>
  );
}
