import mingleScreenshot from '~/assets/portfolio/mingle.webp';
import chatScreenshot from '~/assets/portfolio/mingle-chat.webp';
import promoVideo from '~/assets/portfolio/mingle-promo.mp4';
import { getProject } from '~/data/portfolio';
import { ProjectPage } from '~/layouts/project';
import { baseMeta } from '~/utils/meta';

const title = 'Mingle';
const description =
  'A real-time one-to-one chat app that keeps working when the network does not. Rebuilt in December 2026 with a new black, white, and lime design, a rewritten server, and automated tests.';
const roles = [
  'JavaScript', 'React', 'React Router', 'Zustand', 'Tailwind CSS', 'Three.js', 'Vite',
  'Node.js', 'Express.js', 'Socket.IO', 'Zod', 'MongoDB', 'Mongoose', 'JWT', 'Cloudinary',
  'Resend', 'Arcjet', 'Playwright', 'GitHub Actions', 'Docker', 'Render',
];

export const meta = () => baseMeta({ title, description, prefix: 'Projects' });

const details = [
  {
    heading: 'Conversations that feel live',
    screenshot: {
      src: chatScreenshot,
      size: [2160, 1350],
      alt: 'A Mingle conversation with a reply, a reaction, a pinned message, and live typing.',
    },
    points: [
      ['Live chat.', 'Typing, online status, and sent, delivered, and read ticks.'],
      ['Message tools.', 'Replies, reactions, pins, edits, deletes, and photos.'],
      ['Search.', 'Find any part of a word and jump to the message, or find people by username.'],
      ['Control.', 'Block, mute, and report, with blocking enforced on the server.'],
    ],
  },
  {
    heading: 'Built for bad networks',
    text: 'Messages written offline wait in an outbox, then go out in order and only once. Each message carries its own id, backed by a unique index, so a retry never creates a duplicate. Missed messages are fetched after a reconnect, and a service worker opens the app from the second visit on, even while the server is asleep.',
  },
  {
    heading: 'Accounts and sessions',
    text: 'Accounts have email verification, password reset, and sign out on every device. A 15-minute JWT is paired with a refresh token that is stored only as a hash and replaced on every use. Reusing an old token revokes the whole session.',
  },
  {
    heading: 'Tested and shipped',
    text: 'Unit and API tests, plus Playwright tests in a real browser, run in GitHub Actions along with a Docker image build. The interface has dark and light themes, works from 320px wide, supports the keyboard, and is checked with axe.',
  },
];

export function Mingle() {
  return (
    <ProjectPage
      project={getProject('mingle')}
      description={description}
      roles={roles}
      image={mingleScreenshot}
      imageSize={[1920, 1080]}
      video={promoVideo}
      details={details}
    />
  );
}
