import type { Metadata } from 'next';
import '@/styles/owner-portal.css';

export const metadata: Metadata = {
  title: 'Owner Login — Fyncho',
  description: 'Sign in to manage your salon with Fyncho.',
};

export default function SalonLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
