import { brandIcons } from '~/data/brand-icons';

const strokePaths = {
  activity: 'M3 12h4l3-8 4 16 3-8h4',
  'arrow-left': 'M19 12H5M11 6l-6 6 6 6',
  'arrow-up-right': 'M7 17L17 7M8 7h9v9',
  book: 'M12 6v14M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2z',
  calendar: 'M8 3v4M16 3v4M4 10h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z',
  check: 'M5 13l4 4L19 7',
  close: 'M6 6l12 12M18 6L6 18',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9',
  database: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  file: 'M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8l-5-5zM14 3v5h5M9 13h6M9 17h6',
  home: 'M4 11l8-7 8 7v8a1 1 0 01-1 1H5a1 1 0 01-1-1v-8zM10 20v-6h4v6',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5',
  linkedin: 'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zM8 11v6M8 7.5v.01M12 17v-6M12 13.5c0-1.5 1-2.5 2.2-2.5s2.3 1 2.3 2.5V17',
  mail: 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM3.5 6.5L12 13l8.5-6.5',
  menu: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  moon: 'M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z',
  pin: 'M12 16v5M8 3h8M9 3v6l-3 4v3h12v-3l-3-4V3',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5',
  send: 'M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z',
  shield: 'M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6l8-3z',
  sun: 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5',
  terminal: 'M5 7l5 5-5 5M12 18h7',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.5-6 8-6s8 2 8 6',
  webhook: 'M6 9a3 3 0 100-6 3 3 0 000 6zM18 21a3 3 0 100-6 3 3 0 000 6zM6 9v6a3 3 0 003 3h6M18 15V9a3 3 0 00-3-3H9',
};

// Skills without a brand mark fall back to a matching line icon
const skillFallbacks = {
  SQL: 'database',
  localStorage: 'database',
  Zustand: 'cube',
  'REST APIs': 'webhook',
  'VS Code': 'terminal',
  Arcjet: 'shield',
  Sevalla: 'layers',
};

export function UiIcon({ name, size = 16, ...rest }) {
  const svgProps = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true };

  if (name === 'github') {
    return (
      <svg {...svgProps} fill="currentColor" {...rest}>
        <path d={brandIcons.GitHub} />
      </svg>
    );
  }

  return (
    <svg
      {...svgProps}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d={strokePaths[name]} />
    </svg>
  );
}

export function SkillIcon({ name, size = 15 }) {
  const brandPath = brandIcons[name];
  if (!brandPath) return <UiIcon name={skillFallbacks[name] || 'cube'} size={size} />;

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={brandPath} />
    </svg>
  );
}
