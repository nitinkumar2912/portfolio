import styles from './banner.module.css';

// Seeded so the server and client draw the same scene
function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

const random = createRandom(2912);
const round = value => Number(value.toFixed(1));

const stars = Array.from({ length: 60 }, () => ({
  x: round(random() * 1000),
  y: round(random() * 170),
  r: round(0.8 + random() * 1.4),
}));

const horizon = x => 218 - 26 * Math.sin((x / 1000) * Math.PI * 0.9 + 0.5);

const blooms = Array.from({ length: 330 }, () => {
  const depth = random() ** 1.7;
  const x = random() * 1000;
  const top = horizon(x) + 6;
  return {
    x: round(x),
    y: round(top + depth * (400 - top)),
    r: round(1.3 + depth * 9),
  };
})
  // Leave a clearing behind the clock
  .filter(({ x, y }) => x < 600 || y < 318)
  .sort((a, b) => a.y - b.y);

const petals = Array.from({ length: 14 }, () => ({
  left: `${round(random() * 100)}%`,
  size: `${round(4 + random() * 5)}px`,
  delay: `${round(random() * -14)}s`,
  duration: `${round(8 + random() * 8)}s`,
}));

export function Banner() {
  return (
    <div className={styles.banner} aria-hidden="true">
      <svg
        className={styles.scene}
        viewBox="0 0 1000 400"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="banner-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className={styles.skyTop} />
            <stop offset="1" className={styles.skyBottom} />
          </linearGradient>
          <linearGradient id="banner-field" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className={styles.fieldTop} />
            <stop offset="1" className={styles.fieldBottom} />
          </linearGradient>
          <radialGradient id="banner-glow">
            <stop offset="0" className={styles.glowInner} />
            <stop offset="1" className={styles.glowOuter} />
          </radialGradient>
        </defs>
        <rect width="1000" height="400" fill="url(#banner-sky)" />
        <g className={styles.stars}>
          {stars.map((star, index) => (
            <circle key={index} cx={star.x} cy={star.y} r={star.r} />
          ))}
        </g>
        <circle cx="640" cy="92" r="130" fill="url(#banner-glow)" />
        <circle cx="640" cy="92" r="34" className={styles.moon} />
        <g className={styles.clouds}>
          <path d="M-20 214c10-34 44-40 66-28 8-30 56-40 78-12 26-14 58 0 60 24 24-4 40 8 44 24z" />
          <path d="M770 214c6-26 34-34 54-22 10-34 62-40 82-10 24-16 60-4 62 20 26-6 44 2 52 18z" />
        </g>
        <path
          d="M0 206C160 178 420 172 620 194C780 210 900 214 1000 206V400H0Z"
          fill="url(#banner-field)"
        />
        <g className={styles.blooms}>
          {blooms.map((bloom, index) => (
            <g key={index} transform={`translate(${bloom.x} ${bloom.y})`}>
              <ellipse rx={bloom.r} ry={round(bloom.r * 0.62)} className={styles.petalBase} />
              {bloom.r > 4 && (
                <circle
                  cy={round(bloom.r * -0.12)}
                  r={round(bloom.r * 0.28)}
                  className={styles.bloomCore}
                />
              )}
            </g>
          ))}
        </g>
        <g transform="translate(748 176) scale(1.35)">
          <path
            className={styles.scarf}
            d="M42 49C22 44 8 58-16 48C-6 60 8 66 24 62C10 72-2 72-12 70C4 82 30 74 46 58Z"
          />
          <path
            className={styles.figure}
            d="M2 108C2 72 24 48 50 48C76 48 98 72 98 108C74 116 26 116 2 108Z"
          />
          <path
            className={styles.figure}
            d="M29 34C28 22 26 12 28 2C36 5 42 9 47 13H54C60 8 67 2 76-3C75 9 73 21 72 33C71 47 62 54 50 54C38 54 30 46 29 34Z"
          />
          <path className={styles.scarf} d="M33 46C42 53 58 53 67 46L69 54C58 62 42 62 31 54Z" />
          <path className={styles.rim} d="M76-3C75 9 73 21 72 33M69 54C84 62 95 82 98 108" />
        </g>
      </svg>
      {petals.map((petal, index) => (
        <span
          key={index}
          className={styles.petal}
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  );
}
