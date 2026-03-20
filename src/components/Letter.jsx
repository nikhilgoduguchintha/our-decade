import styles from "./Letter.module.css";

export default function Letter() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.label}>A letter for you</div>

        <div className={styles.letter}>
          <p>
            I'm not here to tell you what to do. I never have been. But I need
            you to hear this — really hear it, not just read it.
          </p>
          <p className={styles.highlight}>
            The happiness you feel when you're with me is not an accident. It's
            not a coincidence. It's not just "comfortable." It's real. It's been
            real for ten years.
          </p>
          <p>
            Your family loves you. I would never ask you to forget that. But
            love from others can only tell you what they want for you — it
            cannot tell you what makes you feel alive. Only you know that. Only
            you know what it feels like to laugh until you can't breathe. Only
            you know the version of yourself that shows up when nobody is
            watching, when there is no pressure, when you are just — free. Trust
            that person. She knows the answer.
          </p>
          <p>
            Look at these memories. Really look at them. Not as someone who has
            to make a decision — but as someone who deserves to remember what
            joy feels like.
          </p>
          <p className={styles.highlight}>
            Whatever you choose, choose it for yourself. Not for your family.
            For you.
          </p>
          <p>
            But I'll be honest — I believe in us. I believe in the decade we
            have already built. And I'm not going anywhere.
          </p>
          <div className={styles.signature}>
            With everything I have,
            <br />
            <em>Always yours.</em>
          </div>
        </div>
      </div>
    </section>
  );
}
