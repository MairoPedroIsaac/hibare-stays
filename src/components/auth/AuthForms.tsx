'use client';

import Link from 'next/link';
import { useActionState, useState, type CSSProperties, type ReactNode } from 'react';
import { requestReset, resetPassword, signInWithPassword, signUp } from '@/app/signin/actions';

const INK = '#162A1E';
const field: CSSProperties = { minHeight: 48, width: '100%', boxSizing: 'border-box', border: '1px solid #D9CDB4', borderRadius: 10, padding: '0 14px', font: 'inherit', color: '#17211A', background: '#FFFCF6' };
const labelStyle: CSSProperties = { fontSize: 12, fontWeight: 700, letterSpacing: '0.04em', color: '#5B6258' };
const linkStyle: CSSProperties = { color: INK, fontWeight: 700, textUnderlineOffset: 3 };

function Field({ id, label, children, aside }: { id: string; label: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <label htmlFor={id} style={labelStyle}>{label}</label>
        {aside}
      </div>
      {children}
    </div>
  );
}

function PasswordInput({ id, autoComplete }: { id: string; autoComplete: 'current-password' | 'new-password' }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: 'relative' }}>
      <input id={id} name="password" type={show ? 'text' : 'password'} autoComplete={autoComplete} required minLength={autoComplete === 'new-password' ? 8 : undefined} style={{ ...field, paddingRight: 64 }} />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} style={{ position: 'absolute', right: 6, top: 6, bottom: 6, padding: '0 10px', border: 0, borderRadius: 8, background: 'transparent', color: '#5B6258', font: 'inherit', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  );
}

/** Keeps what was typed when the form comes back with an error (React clears plain form fields). */
function KeptInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [value, setValue] = useState('');
  return <input {...props} value={value} onChange={(e) => setValue(e.target.value)} style={field} />;
}

function Submit({ pending, idle, busy }: { pending: boolean; idle: string; busy: string }) {
  return (
    <button type="submit" disabled={pending} style={{ minHeight: 52, width: '100%', borderRadius: 999, border: 0, background: INK, color: '#FFFCF6', font: 'inherit', fontSize: 16, fontWeight: 700, cursor: pending ? 'default' : 'pointer', opacity: pending ? 0.7 : 1 }}>
      {pending ? busy : idle}
    </button>
  );
}

function Message({ text, tone = 'error' }: { text: string; tone?: 'error' | 'ok' }) {
  if (!text) return null;
  return tone === 'ok'
    ? <p role="status" style={{ margin: 0, padding: '12px 14px', borderLeft: '3px solid #C8A96B', background: '#FBF1DC', color: '#3F3A22', fontSize: 15 }}>{text}</p>
    : <p role="alert" style={{ margin: 0, fontSize: 14, fontWeight: 600, color: '#9A3B24' }}>{text}</p>;
}

const formStyle: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 14 };

export function PasswordSignInForm({ next }: { next: string }) {
  const [error, action, pending] = useActionState(signInWithPassword, '');
  return (
    <form action={action} style={formStyle}>
      <input type="hidden" name="next" value={next} />
      <Field id="si-email" label="Email">
        <KeptInput id="si-email" name="email" type="email" autoComplete="email" required />
      </Field>
      <Field id="si-pw" label="Password" aside={<Link href="/forgot" style={{ ...linkStyle, fontSize: 13, fontWeight: 600 }}>Forgot password?</Link>}>
        <PasswordInput id="si-pw" autoComplete="current-password" />
      </Field>
      <Submit pending={pending} idle="Sign in" busy="Signing in…" />
      <Message text={error} />
      <p style={{ margin: '4px 0 0', fontSize: 15, color: '#5B6258' }}>New to Hibare? <Link href={`/signup?next=${encodeURIComponent(next)}`} style={linkStyle}>Create an account</Link></p>
    </form>
  );
}

export function SignUpForm({ next }: { next: string }) {
  const [error, action, pending] = useActionState(signUp, '');
  return (
    <form action={action} style={formStyle}>
      <input type="hidden" name="next" value={next} />
      <Field id="su-name" label="Your name">
        <KeptInput id="su-name" name="name" type="text" autoComplete="name" required />
      </Field>
      <Field id="su-email" label="Email">
        <KeptInput id="su-email" name="email" type="email" autoComplete="email" required />
      </Field>
      <Field id="su-pw" label="Password (at least 8 characters)">
        <PasswordInput id="su-pw" autoComplete="new-password" />
      </Field>
      <Submit pending={pending} idle="Create my account" busy="Creating your account…" />
      <Message text={error} />
      <p style={{ margin: '4px 0 0', fontSize: 15, color: '#5B6258' }}>Already have an account? <Link href={`/signin?next=${encodeURIComponent(next)}`} style={linkStyle}>Sign in</Link></p>
    </form>
  );
}

export function ForgotForm() {
  const [result, action, pending] = useActionState(requestReset, '');
  const cut = result.indexOf(':');
  const tone = cut > 0 ? (result.slice(0, cut) as 'ok' | 'error') : 'error';
  const text = cut > 0 ? result.slice(cut + 1) : result;
  if (tone === 'ok') return <Message tone="ok" text={text} />;
  return (
    <form action={action} style={formStyle}>
      <Field id="fp-email" label="Email">
        <KeptInput id="fp-email" name="email" type="email" autoComplete="email" required />
      </Field>
      <Submit pending={pending} idle="Send me a link" busy="Sending…" />
      <Message text={text} />
      <p style={{ margin: '4px 0 0', fontSize: 15, color: '#5B6258' }}>Remembered it? <Link href="/signin" style={linkStyle}>Sign in</Link></p>
    </form>
  );
}

export function ResetForm({ email, token }: { email: string; token: string }) {
  const [error, action, pending] = useActionState(resetPassword, '');
  return (
    <form action={action} style={formStyle}>
      <input type="hidden" name="email" value={email} />
      <input type="hidden" name="token" value={token} />
      {/* Lets password managers save the new password under the right email. */}
      <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
      <Field id="rp-pw" label="New password (at least 8 characters)">
        <PasswordInput id="rp-pw" autoComplete="new-password" />
      </Field>
      <Submit pending={pending} idle="Save my new password" busy="Saving…" />
      <Message text={error} />
    </form>
  );
}
