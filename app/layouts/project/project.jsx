import { useEffect, useRef } from 'react';
import { ActionLink, SectionTitle, Shell, SkillIcon, ui } from '~/layouts/shell';
import styles from './project.module.css';

function Screenshot({ src, alt, size }) {
  return (
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label="Open full-size screenshot">
      <img src={src} alt={alt} width={size[0]} height={size[1]} />
    </a>
  );
}

/** Plays as soon as the page opens, muted if the browser blocks sound */
function Video({ src, poster, label, size }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={styles.video}
      src={src}
      poster={poster}
      width={size[0]}
      height={size[1]}
      aria-label={label}
      controls
      playsInline
      preload="metadata"
    />
  );
}

export function ProjectPage({
  project,
  description,
  roles,
  image,
  imageSize,
  video,
  details,
}) {
  const { title, tagline, url, github, alt } = project;

  return (
    <Shell title={title} subtitle={tagline} backTo="/#projects">
      <div className={styles.intro}>
        {video ? (
          <Video src={video} poster={image} label={`${title} promo video`} size={imageSize} />
        ) : (
          <Screenshot src={image} alt={alt} size={imageSize} />
        )}
        <p>{description}</p>
        <div className={ui.actions}>
          <ActionLink primary href={url} icon="arrow-up-right">
            Open live app
          </ActionLink>
          <ActionLink href={github} icon="github">
            GitHub repository
          </ActionLink>
        </div>
      </div>
      {details.map(({ heading, text, points, screenshot }) => (
        <section key={heading}>
          <SectionTitle>{heading}</SectionTitle>
          <div className={styles.detail}>
            {screenshot && <Screenshot {...screenshot} />}
            {text && <p>{text}</p>}
            {points && (
              <ul>
                {points.map(([label, detail]) => (
                  <li key={label}>
                    <strong>{label}</strong> {detail}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
      <section>
        <SectionTitle>Built with</SectionTitle>
        <div className={ui.content}>
          <ul className={ui.chips}>
            {roles.map(role => (
              <li className={ui.chip} key={role}>
                <SkillIcon name={role} />
                {role}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
