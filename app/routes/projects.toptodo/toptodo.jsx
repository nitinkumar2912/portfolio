import topTodoScreenshot from '~/assets/portfolio/toptodo.webp';
import { getProject } from '~/data/portfolio';
import { ProjectPage } from '~/layouts/project';
import { baseMeta } from '~/utils/meta';

const title = 'TopTodo';
const description =
  'A lightweight JavaScript task manager for organizing projects, due dates, and upcoming work, with tasks saved locally in the browser.';
const roles = ['JavaScript', 'HTML', 'CSS', 'Webpack', 'date-fns', 'localStorage'];

export const meta = () => baseMeta({ title, description, prefix: 'Projects' });

const details = [
  {
    heading: 'A clear place to start',
    text: 'TopTodo keeps the task list focused while still making room for projects, due dates, and High, Medium, or Low priorities. Today, Tomorrow, and This week views collect tasks from every project. Tasks stay in local storage, so the app can be used without creating an account.',
  },
  {
    heading: 'Small, reusable pieces',
    text: 'The app is built with vanilla JavaScript and Webpack. Reusable modules organize the interface, date-fns supports due date scheduling, and saved tasks are turned back into class instances when the app loads. Separate Webpack configurations cover development and production.',
  },
];

export function TopTodo() {
  return (
    <ProjectPage
      project={getProject('toptodo')}
      description={description}
      roles={roles}
      image={topTodoScreenshot}
      imageSize={[2560, 1440]}
      details={details}
    />
  );
}
