import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.heart}>♥</div>

      <p className={styles.quote}>
        "The world can wait. Your family can pressure. Time can pass. I will be
        here — the same person, in the same place, with the same love. Whenever
        you're ready. However long it takes."
      </p>

      <p className={styles.quote}>
        "I am not a backup plan. I am not a maybe. I am the person who chose you
        every single day for ten years — and I am still choosing you. That
        doesn't scare me. It never did."
      </p>

      <p className={styles.quote}>
        "I won't pretend this doesn't hurt. It does. But even now, even through
        this — all I want is you. Just you. That's the most honest thing I
        know."
      </p>

      <div className={styles.line} />
      <p className={styles.sub}>A decade of us · Always.</p>
    </footer>
  );
}
