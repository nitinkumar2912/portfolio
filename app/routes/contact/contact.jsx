import { Form, useActionData, useNavigation } from '@remix-run/react';
import config from '~/config.json';
import { useFormInput } from '~/hooks';
import { ActionLink, Shell, UiIcon, ui } from '~/layouts/shell';
import { baseMeta } from '~/utils/meta';
import { MAX_EMAIL_LENGTH, MAX_MESSAGE_LENGTH, MAX_NAME_LENGTH } from './constants';
import styles from './contact.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Contact',
    description:
      'Send me a message if you’re interested in discussing a project or if you just want to say hi',
  });
};

function Field({ label, name, field, serverError, multiline, optional, ...rest }) {
  const { error: inputError, ...inputProps } = field;
  const error = inputError || serverError;
  const Control = multiline ? 'textarea' : 'input';

  return (
    <div className={styles.field}>
      <label htmlFor={name}>
        {label} {optional && <span>(optional)</span>}
      </label>
      <Control
        id={name}
        name={name}
        required={!optional}
        rows={multiline ? 4 : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
        {...inputProps}
      />
      {error && (
        <p className={styles.error} id={`${name}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const Contact = () => {
  const name = useFormInput('');
  const email = useFormInput('');
  const message = useFormInput('');
  const actionData = useActionData();
  const { state } = useNavigation();
  const sending = state === 'submitting';
  const errors = (!sending && actionData?.errors) || {};

  return (
    <Shell title="Contact" subtitle="Send a message or just say hello." backTo="/">
      {actionData?.success ? (
        <div className={styles.complete} role="status">
          <span className={styles.completeIcon}>
            <UiIcon name="check" size={20} />
          </span>
          <h2>Message Sent</h2>
          <p>I’ll get back to you within a couple days, sit tight</p>
          <ActionLink href="/" icon="arrow-left">
            Back to homepage
          </ActionLink>
        </div>
      ) : (
        <Form className={styles.form} method="post">
          {/* Hidden honeypot field to identify bots */}
          <div className={styles.botkiller} aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              maxLength={MAX_EMAIL_LENGTH}
            />
          </div>
          <Field
            label="Your name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            maxLength={MAX_NAME_LENGTH}
            field={name}
            serverError={errors.name}
          />
          <Field
            optional
            label="Your email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={MAX_EMAIL_LENGTH}
            field={email}
            serverError={errors.email}
          />
          <Field
            multiline
            label="Message"
            name="message"
            autoComplete="off"
            placeholder="What would you like to talk about?"
            maxLength={MAX_MESSAGE_LENGTH}
            field={message}
            serverError={errors.message}
          />
          {errors.general && (
            <p className={styles.generalError} role="alert">
              {errors.general}
            </p>
          )}
          <div className={styles.submit}>
            <button className={ui.action} data-primary="true" type="submit" disabled={sending}>
              <UiIcon name="send" size={15} />
              {sending ? 'Sending...' : 'Send message'}
            </button>
          </div>
        </Form>
      )}
      <div className={styles.chat}>
        <p>
          <strong>Prefer to talk?</strong> Book a quick chat to discuss code, projects, or
          just say hello.
        </p>
        <div className={ui.actions}>
          <ActionLink href={config.cal} icon="calendar">
            Book a quick chat
          </ActionLink>
          <ActionLink href={`mailto:${config.email}`} icon="mail">
            Email
          </ActionLink>
        </div>
      </div>
    </Shell>
  );
};
