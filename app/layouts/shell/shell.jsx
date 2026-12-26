import { Link } from '@remix-run/react';
import { useEffect, useState } from 'react';
import { useTheme } from '~/components/theme-provider';
import { classes } from '~/utils/style';
import { Banner } from './banner';
import { Clock } from './clock';
import { CommandPalette } from './command-palette';
import { UiIcon } from './icons';
import styles from './shell.module.css';

export function Shell({ title, subtitle, avatar, backTo, banner, aside, children }) {
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen(open => !open);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={styles.shell}>
      <div className={styles.top}>
        {banner && <Banner />}
        <Clock />
      </div>
      <header className={classes(styles.header, styles.ruled)} data-page={!avatar}>
        {backTo && (
          <Link className={styles.back} to={backTo} aria-label="Back">
            <UiIcon name="arrow-left" />
          </Link>
        )}
        {avatar && (
          <span className={styles.avatar}>
            <img src={avatar} alt={`${title}’s profile`} width="80" height="80" />
          </span>
        )}
        <div className={styles.identity}>
          <h1 className={styles.name}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        {toggleTheme && (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.kbdButton}
              aria-label="Open navigation menu"
              onClick={() => setPaletteOpen(true)}
            >
              <kbd>⌘ K</kbd>
            </button>
            <button
              type="button"
              className={styles.themeButton}
              aria-label="Toggle theme"
              onClick={() => toggleTheme()}
            >
              <UiIcon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
            </button>
          </div>
        )}
      </header>
      {children}
      <div className={styles.end} aria-hidden="true" />
      {aside}
      {toggleTheme && (
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      )}
    </div>
  );
}

/** Section title between two full-width dotted rules */
export function SectionTitle({ children, note }) {
  return (
    <div className={classes(styles.sectionTitle, styles.ruled)}>
      <h2>{children}</h2>
      {note && <span className={styles.note}>{note}</span>}
    </div>
  );
}

export function Card({ className, children, ...rest }) {
  return (
    <div className={classes(styles.card, className)} {...rest}>
      <div className={styles.cardInner}>{children}</div>
    </div>
  );
}

/** Router link for internal paths, plain anchor for everything else */
export function ActionLink({ href, icon, primary, children, ...rest }) {
  const props = {
    className: styles.action,
    'data-primary': primary,
    ...rest,
  };
  const content = (
    <>
      {icon && <UiIcon name={icon} size={15} />}
      {children}
    </>
  );

  if (href.startsWith('/')) {
    return (
      <Link to={href} {...props}>
        {content}
      </Link>
    );
  }

  const external = href.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <a href={href} {...external} {...props}>
      {content}
    </a>
  );
}
