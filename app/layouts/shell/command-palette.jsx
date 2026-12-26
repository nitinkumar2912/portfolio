import { useNavigate } from '@remix-run/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from '~/components/theme-provider';
import config from '~/config.json';
import { projects, sections, socials } from '~/data/portfolio';
import { UiIcon } from './icons';
import styles from './command-palette.module.css';

const items = [
  { group: 'Pages', label: 'Home', icon: 'home', to: '/' },
  { group: 'Pages', label: 'Send a message', icon: 'send', to: '/contact' },
  ...sections.map(({ id, label, icon }) => ({
    group: 'Sections',
    label,
    icon,
    to: `/#${id}`,
  })),
  ...projects.map(({ slug, title, tagline }) => ({
    group: 'Projects',
    label: title,
    hint: tagline,
    icon: 'code',
    to: `/projects/${slug}`,
  })),
  { group: 'Links', label: 'Book a quick chat', icon: 'calendar', href: config.cal },
  ...socials.map(({ label, icon, href }) => ({ group: 'Links', label, icon, href })),
  { group: 'Actions', label: 'Toggle theme', icon: 'sun', action: 'theme' },
];

export function CommandPalette({ open, onClose }) {
  const dialogRef = useRef();
  const listRef = useRef();
  const inputRef = useRef();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const { toggleTheme } = useTheme();
  const navigate = useNavigate();

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;
    return items.filter(({ label, group, hint = '' }) =>
      `${label} ${group} ${hint}`.toLowerCase().includes(term)
    );
  }, [query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      setQuery('');
      setSelected(0);
      dialog.showModal();
      inputRef.current.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [selected]);

  function run(item) {
    if (!item) return;
    // Close first so the dialog doesn't hand focus back after the page has scrolled
    dialogRef.current.close();
    if (item.action === 'theme') toggleTheme();
    else if (item.to) navigate(item.to);
    else if (item.href.startsWith('mailto:')) window.location.href = item.href;
    else window.open(item.href, '_blank', 'noopener,noreferrer');
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!results.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setSelected(index => (index + step + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(results[selected]);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Navigation menu"
      onClose={onClose}
      onClick={event => event.target === dialogRef.current && dialogRef.current.close()}
    >
      <div className={styles.panel}>
        <div className={styles.header}>
          <span className={styles.badge}>
            <UiIcon name="menu" size={18} />
          </span>
          <div>
            <p className={styles.title}>Navigation Menu</p>
            <p className={styles.subtitle}>Jump to a section, project, or link</p>
          </div>
          <button
            type="button"
            className={styles.close}
            aria-label="Close menu"
            onClick={() => dialogRef.current.close()}
          >
            <UiIcon name="close" />
          </button>
        </div>
        <div className={styles.search}>
          <UiIcon name="search" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results.length ? `palette-${selected}` : undefined}
            aria-label="Search"
            placeholder="Search sections, projects, links..."
            autoComplete="off"
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            onKeyDown={handleKeyDown}
          />
        </div>
        <div className={styles.list} id="palette-list" role="listbox" ref={listRef}>
          {results.length === 0 && <p className={styles.empty}>No results found.</p>}
          {results.map((item, index) => (
            <div key={`${item.group}-${item.label}`} role="presentation">
              {item.group !== results[index - 1]?.group && (
                <p className={styles.group}>{item.group}</p>
              )}
              <button
                type="button"
                role="option"
                tabIndex={-1}
                id={`palette-${index}`}
                aria-selected={index === selected}
                className={styles.item}
                onMouseMove={() => setSelected(index)}
                onClick={() => run(item)}
              >
                <UiIcon name={item.icon} />
                <span>{item.label}</span>
                {item.hint && <span className={styles.hint}>{item.hint}</span>}
                {item.href && <UiIcon name="arrow-up-right" size={13} className={styles.external} />}
              </button>
            </div>
          ))}
        </div>
        <div className={styles.footer}>
          <span>↑ ↓ to navigate</span>
          <span>↵ to select</span>
          <span className={styles.escape}>esc to close</span>
        </div>
      </div>
    </dialog>
  );
}
