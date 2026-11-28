import type { Metadata } from 'next';
import AuthShell, { AuthPage } from '@/components/auth/AuthShell';
import { ForgotForm } from '@/components/auth/AuthForms';

export const metadata: Metadata = { title: 'Forgot password', robots: { index: false } };

export default function ForgotPage() {
  return (
    <AuthPage>
      <AuthShell title="Forgot your password?" intro="Enter your email and we'll send you a link to set a new one." legal={false}>
        <ForgotForm />
      </AuthShell>
    </AuthPage>
  );
}
