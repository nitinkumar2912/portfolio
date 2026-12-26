import { useEffect, useState } from 'react';
import styles from './shell.module.css';

// 5x7 dot-matrix glyphs, one 5-bit number per row
const glyphs = {
  0: [14, 17, 19, 21, 25, 17, 14],
  1: [4, 12, 4, 4, 4, 4, 14],
  2: [14, 17, 1, 2, 4, 8, 31],
  3: [31, 2, 4, 2, 1, 17, 14],
  4: [2, 6, 10, 18, 31, 2, 2],
  5: [31, 16, 30, 1, 1, 17, 14],
  6: [6, 8, 16, 30, 17, 17, 14],
  7: [31, 1, 2, 4, 8, 8, 8],
  8: [14, 17, 17, 14, 17, 17, 14],
  9: [14, 17, 17, 15, 1, 2, 12],
  ':': [0, 4, 0, 0, 0, 4, 0],
};

const formatTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).format(new Date());

export function Clock() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(formatTime());
    const interval = setInterval(() => setTime(formatTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  return (
    <svg
      className={styles.clock}
      viewBox={`0 0 ${time.length * 6} 7`}
      role="img"
      aria-label="Current time in India"
    >
      <title>Current time in India</title>
      {[...time].flatMap((character, index) =>
        glyphs[character].flatMap((bits, row) =>
          [0, 1, 2, 3, 4]
            .filter(column => bits & (16 >> column))
            .map(column => (
              <circle
                key={`${index}-${row}-${column}`}
                cx={index * 6 + column + 0.5}
                cy={row + 0.5}
                r="0.36"
              />
            ))
        )
      )}
    </svg>
  );
}
