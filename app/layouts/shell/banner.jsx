import { useEffect, useRef } from 'react';
import styles from './banner.module.css';

const TAU = Math.PI * 2;
const between = (min, max) => min + Math.random() * (max - min);

// depth: 0 is far (small, slow, faint), 1 is close to the viewer
function createPetal(width, height, anywhere) {
  const depth = Math.random() ** 1.6;
  return {
    x: between(0, width * 1.25),
    y: anywhere ? between(-10, height) : -14,
    depth,
    size: 2.5 + depth * 5,
    fall: 9 + depth * 20,
    drift: 14 + depth * 30,
    sway: between(6, 18),
    swayRate: between(0.5, 1.2),
    phase: between(0, TAU),
    angle: between(0, TAU),
    spin: between(-1.3, 1.3),
    flipRate: between(0.8, 2.2),
  };
}

/** Draws petals blowing across the banner. Returns a cleanup function. */
function startPetals(canvas) {
  const context = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let petals = [];
  let frame = 0;
  let last = 0;
  let time = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.round(Math.min(34, Math.max(16, width / 22)));
    petals = Array.from({ length: count }, () => createPetal(width, height, true));
  };

  const draw = now => {
    // Cap the step so petals don't jump after the tab was in the background
    const step = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += step;
    const gust = 1 + 0.45 * Math.sin(time * 0.5) + 0.2 * Math.sin(time * 1.3);

    context.clearRect(0, 0, width, height);
    context.fillStyle = getComputedStyle(canvas).color;

    petals.forEach((petal, index) => {
      petal.x -= petal.drift * gust * step;
      petal.y += petal.fall * step;
      petal.angle += petal.spin * step;

      if (petal.y > height + 14 || petal.x < -30) {
        petals[index] = createPetal(width, height, false);
        return;
      }

      const { size, phase } = petal;
      const flip = 0.25 + 0.75 * Math.abs(Math.cos(time * petal.flipRate + phase));

      context.save();
      context.globalAlpha = 0.4 + petal.depth * 0.5;
      context.translate(
        petal.x + Math.sin(time * petal.swayRate + phase) * petal.sway,
        petal.y
      );
      context.rotate(petal.angle);
      context.scale(flip, 1);
      context.beginPath();
      context.moveTo(0, -size);
      context.bezierCurveTo(size * 0.9, -size * 0.5, size * 0.7, size * 0.7, 0, size);
      context.bezierCurveTo(-size * 0.7, size * 0.7, -size * 0.9, -size * 0.5, 0, -size);
      context.fill();
      context.restore();
    });

    frame = requestAnimationFrame(draw);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const resizeObserver = new ResizeObserver(resize);
  // Only animate while the banner is on screen
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    } else if (!entry.isIntersecting) {
      stop();
    }
  });

  resize();
  resizeObserver.observe(canvas);
  visibilityObserver.observe(canvas);

  return () => {
    stop();
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
  };
}

export function Banner() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return startPetals(canvasRef.current);
  }, []);

  return (
    <div className={styles.banner} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.petals} />
    </div>
  );
}
