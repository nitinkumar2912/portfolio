import { Link } from '@remix-run/react';
import { useEffect, useState } from 'react';
import profileImage from '~/assets/profile-nitin.jpg';
import { GithubContributions } from '~/components/github-contributions';
import config from '~/config.json';
import {
  currentFocus,
  foundations,
  githubUrl,
  projects,
  sections,
  skillGroups,
  socials,
} from '~/data/portfolio';
import { ActionLink, Card, SectionTitle, Shell, SkillIcon, UiIcon, ui } from '~/layouts/shell';
import { baseMeta } from '~/utils/meta';
import styles from './home.module.css';

export const meta = () => {
  return baseMeta({
    title: config.role,
    description: `${config.name} is a Computer Science student at Delhi Technological University and a MERN stack developer building full-stack web applications.`,
  });
};

function SectionIndex() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const update = () => {
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const reached = sections.filter(
        ({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= 240
      );
      setActive((atEnd ? sections : reached).at(-1)?.id ?? sections[0].id);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <nav className={styles.index} aria-label="Sections">
      <p>Index</p>
      {sections.map(({ id, label }) => (
        <Link key={id} to={`/#${id}`} aria-current={active === id ? 'true' : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}

function ProjectCard({ project }) {
  const { slug, title, summary, image, imageSize, cardStack } = project;

  return (
    <article className={styles.project}>
      <div className={styles.preview}>
        <span className={styles.art} data-art={slug} aria-hidden="true" />
        <span className={styles.pin}>
          <UiIcon name="pin" size={13} />
        </span>
        <img src={image} alt="" width={imageSize[0]} height={imageSize[1]} loading="lazy" />
      </div>
      <div className={styles.projectHeading}>
        <h3>
          <Link className={styles.cover} to={`/projects/${slug}`}>
            {title}
          </Link>
        </h3>
        <span className={styles.live}>Live</span>
      </div>
      <p>{summary}</p>
      <div className={styles.projectFooter}>
        <span className={styles.stack} role="img" aria-label={`Built with ${cardStack.join(', ')}`}>
          {cardStack.map(name => (
            <SkillIcon key={name} name={name} />
          ))}
        </span>
        <span className={styles.view} aria-hidden="true">
          View Project <UiIcon name="arrow-up-right" size={13} />
        </span>
      </div>
    </article>
  );
}

export const Home = () => (
  <Shell
    banner
    title={config.name}
    subtitle={config.role}
    avatar={profileImage}
    aside={<SectionIndex />}
  >
    <section id="about" className={styles.about}>
      <p>
        I build full-stack web apps and take them all the way to production. Computer Science
        student at <strong>Delhi Technological University</strong>, working mostly with React,
        Node.js, and MongoDB.
      </p>
      <ul>
        <li>
          Built <Link to="/projects/mingle">Mingle</Link>, a real-time chat app that{' '}
          <strong>keeps working offline</strong> and never sends a message twice.
        </li>
        <li>
          Built <Link to="/projects/jobtrackr">JobTrackr</Link>, a job search tracker with a{' '}
          <strong>drag-and-drop board and analytics</strong>.
        </li>
        <li>
          Open to <strong>software engineering internships</strong>.
        </li>
      </ul>
      <div className={ui.actions}>
        <ActionLink primary href={config.cal} icon="calendar">
          Book a quick chat
        </ActionLink>
        <ActionLink href="/contact" icon="send">
          Send me a message
        </ActionLink>
      </div>
      <p className={styles.socialsLabel}>
        Here are my <strong>socials</strong>
      </p>
      <div className={ui.actions}>
        {socials.map(({ label, href, icon }) => (
          <ActionLink key={label} href={href} icon={icon}>
            {label}
          </ActionLink>
        ))}
      </div>
    </section>

    <section id="projects">
      <SectionTitle>Projects</SectionTitle>
      <div className={styles.projects}>
        {projects.map(project => (
          <ProjectCard key={project.slug} project={project} />
        ))}
        <div className={styles.more}>
          <UiIcon name="github" size={22} />
          <p>More code and experiments live on my GitHub.</p>
          <ActionLink href={githubUrl}>
            View All <UiIcon name="arrow-up-right" size={13} />
          </ActionLink>
        </div>
      </div>
    </section>

    <section id="github">
      <GithubContributions />
    </section>

    <section id="skills">
      <SectionTitle>Skills &amp; Technologies</SectionTitle>
      <div className={ui.content}>
        {skillGroups.map(({ title, skills }) => (
          <div className={styles.skillGroup} key={title}>
            <h3 className={ui.label}>{title}</h3>
            <ul className={ui.chips}>
              {skills.map(skill => (
                <li className={ui.chip} key={skill}>
                  <SkillIcon name={skill} />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section id="education">
      <SectionTitle>Education &amp; Focus</SectionTitle>
      <div className={styles.cards}>
        <Card>
          <div className={styles.cardBlock}>
            <h3>Delhi Technological University</h3>
            <p>Computer Science student</p>
          </div>
          <div className={styles.cardBlock}>
            <h4 className={ui.label}>Computer science foundations</h4>
            <ul className={styles.foundations}>
              {foundations.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Card>
        <Card>
          <div className={styles.cardBlock}>
            <h3>Current focus</h3>
          </div>
          {currentFocus.map(({ title, detail }) => (
            <div className={styles.cardBlock} key={title}>
              <h4>{title}</h4>
              <p>{detail}</p>
            </div>
          ))}
        </Card>
      </div>
    </section>

    <section id="contact">
      <SectionTitle>Contact</SectionTitle>
      <div className={styles.contact}>
        <blockquote>Let’s build something useful.</blockquote>
        <p>I’m open to interesting projects, internships, and good conversations.</p>
        <div className={ui.actions}>
          <ActionLink primary href="/contact" icon="send">
            Send me a message
          </ActionLink>
          <ActionLink href={config.cal} icon="calendar">
            Book a quick chat
          </ActionLink>
        </div>
        <footer>
          © {new Date().getFullYear()} {config.name}
        </footer>
      </div>
    </section>
  </Shell>
);
