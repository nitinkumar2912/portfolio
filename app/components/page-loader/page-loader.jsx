import styles from './page-loader.module.css';

// Plays once per full page load, in CSS alone, so it always clears even when
// JavaScript is slow or fails. Route changes don't replay it.
export const PageLoader = () => (
  <div className={styles.loader} aria-hidden="true">
    <div className={styles.speeder}>
      <div className={styles.pack}>
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className={styles.base}>
        <span />
        <div className={styles.face} />
      </div>
    </div>
    <div className={styles.streaks}>
      <span />
      <span />
      <span />
      <span />
    </div>
    <p className={styles.label}>Loading</p>
  </div>
);
