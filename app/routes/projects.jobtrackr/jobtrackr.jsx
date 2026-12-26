import jobTrackrScreenshot from '~/assets/portfolio/jobtrackr.png';
import { getProject } from '~/data/portfolio';
import { ProjectPage } from '~/layouts/project';
import { baseMeta } from '~/utils/meta';

const title = 'JobTrackr';
const description =
  'A JavaScript MERN job application tracker for managing internship and placement pipelines, recruiter details, interview notes, analytics, and follow-ups.';
const roles = [
  'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT', 'Render', 'Vercel',
];

export const meta = () => baseMeta({ title, description, prefix: 'Projects' });

const details = [
  {
    heading: 'One place for the job search',
    text: 'Applications often end up spread across spreadsheets, inboxes, and saved links. JobTrackr brings them into a drag-and-drop Kanban board, with recruiter and salary details, interview notes, task checklists, an activity timeline, and reminders for the next follow-up.',
  },
  {
    heading: 'From application to analytics',
    text: 'JWT authentication protects each account. MongoDB Atlas stores the application data, while an Express API serves the React client. Recharts dashboards show status distribution, sources, monthly trends, and offers against rejections. Applications can be searched, filtered, sorted, and exported to CSV.',
  },
];

export function JobTrackr() {
  return (
    <ProjectPage
      project={getProject('jobtrackr')}
      description={description}
      roles={roles}
      image={jobTrackrScreenshot}
      imageSize={[3398, 1872]}
      details={details}
    />
  );
}
