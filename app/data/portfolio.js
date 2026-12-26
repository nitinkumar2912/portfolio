import mingleImage from '~/assets/portfolio/mingle-preview.webp';
import jobTrackrImage from '~/assets/portfolio/jobtrackr-preview.png';
import topTodoImage from '~/assets/portfolio/toptodo-preview.webp';
import config from '~/config.json';

export const githubUrl = `https://github.com/${config.github}`;
export const linkedinUrl = `https://www.linkedin.com/in/${config.linkedin}/`;

export const sections = [
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'projects', label: 'Projects', icon: 'code' },
  { id: 'github', label: 'GitHub', icon: 'activity' },
  { id: 'skills', label: 'Skills', icon: 'layers' },
  { id: 'education', label: 'Education', icon: 'book' },
  { id: 'contact', label: 'Contact', icon: 'send' },
];

export const socials = [
  { label: 'GitHub', href: githubUrl, icon: 'github' },
  { label: 'LinkedIn', href: linkedinUrl, icon: 'linkedin' },
  { label: 'Email', href: `mailto:${config.email}`, icon: 'mail' },
  { label: 'Résumé', href: config.resume, icon: 'file' },
];

export const projects = [
  {
    slug: 'mingle',
    title: 'Mingle',
    tagline: 'Real-time chat that survives bad networks',
    summary:
      'A one-to-one chat app with live typing and read ticks, an offline outbox, message search, and a 3D interface.',
    image: mingleImage,
    imageSize: [1080, 675],
    alt: 'Mingle landing page with 3D chat bubbles and a chat demo visitors can try.',
    cardStack: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'Three.js'],
    url: 'https://ghub-chatify-app.onrender.com',
    github: 'https://github.com/nitinkumar2912/Ghub-chatify-app',
  },
  {
    slug: 'jobtrackr',
    title: 'JobTrackr',
    tagline: 'Job search command center',
    summary:
      'A MERN job application tracker with a drag-and-drop board, analytics, follow-up reminders, and CSV export.',
    image: jobTrackrImage,
    imageSize: [1280, 705],
    alt: 'JobTrackr dashboard with application pipeline and analytics.',
    cardStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    url: 'https://job-tracker-client-murex.vercel.app',
    github: 'https://github.com/nitinkumar2912/JobTracker',
  },
  {
    slug: 'toptodo',
    title: 'TopTodo',
    tagline: 'A focused task manager',
    summary:
      'A vanilla JavaScript task manager with projects, priorities, and Today, Tomorrow, and This week views.',
    image: topTodoImage,
    imageSize: [1080, 608],
    alt: 'TopTodo inbox with due dates, priorities, and project navigation.',
    cardStack: ['JavaScript', 'HTML', 'CSS', 'Webpack', 'date-fns'],
    url: 'https://nitinkumar2912.github.io/TopTodo/',
    github: 'https://github.com/nitinkumar2912/TopTodo',
  },
];

export const getProject = slug => projects.find(project => project.slug === slug);

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['C', 'C++', 'JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend development',
    skills: ['React', 'React Router', 'Tailwind CSS', 'DaisyUI', 'Zustand', 'Three.js'],
  },
  {
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'Django', 'REST APIs', 'JWT', 'Socket.IO', 'Zod'],
  },
  {
    title: 'Databases & storage',
    skills: ['MongoDB', 'MongoDB Atlas', 'Mongoose', 'SQL', 'localStorage'],
  },
  {
    title: 'Tools & integrations',
    skills: [
      'Git', 'GitHub', 'Postman', 'VS Code', 'Vite', 'Webpack', 'date-fns',
      'Cloudinary', 'Resend', 'Arcjet', 'Playwright',
    ],
  },
  {
    title: 'Deployment & CI',
    skills: ['Docker', 'GitHub Actions', 'Render', 'Vercel', 'Sevalla'],
  },
];

export const foundations = [
  'Data structures & algorithms',
  'OOP',
  'DBMS',
  'Operating systems',
  'Computer networks',
];

export const currentFocus = [
  { title: 'Full-stack projects', detail: 'Building with React, Node.js, Express, and MongoDB' },
  { title: 'Data structures & algorithms', detail: 'Practicing problem solving' },
  { title: 'Software engineering internships', detail: 'Preparing and open to opportunities' },
];
