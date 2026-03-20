import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.grain} />

      <div className={styles.content}>
        <p className={styles.eyebrow}>For you. Only you.</p>

        <h1 className={styles.title}>
          Ten years of <em>you</em><br />being my home.
        </h1>

        <p className={styles.message}>
          I know the world feels heavy right now.<br />
          I know there are voices pulling you in every direction.<br />
          I'm not here to be one more voice.<br /><br />
          I just want you to remember <em>how you felt</em> —<br />
          in all the moments we shared.<br />
          Scroll down. Take your time.<br />
          Let yourself feel it.
        </p>

        <div className={styles.hint}>
          <div className={styles.arrow} />
        </div>
      </div>
    </section>
  );
}
