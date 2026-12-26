import { ActionLink, Shell } from '~/layouts/shell';
import styles from './error.module.css';

const getMessage = error => {
  if (error?.status === 404) return 'This page could not be found. It may have moved or been deleted.';
  if (error?.status === 405) return error.data;
  return error?.statusText || error?.data || 'Something went wrong while loading this page.';
};

export function Error({ error }) {
  return (
    <Shell title={error?.status ? `Error ${error.status}` : 'Error'} backTo="/">
      <div className={styles.page}>
        <p>{getMessage(error)}</p>
        <ActionLink href="/" icon="arrow-left">
          Back to homepage
        </ActionLink>
      </div>
    </Shell>
  );
}
