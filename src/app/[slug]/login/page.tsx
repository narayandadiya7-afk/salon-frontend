'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Lock, Mail } from 'lucide-react';
import { Surface } from '@/components/owner/owner-portal/primitives';
import { Button } from '@/components/owner/owner-portal/button';
import { Input } from '@/components/owner/owner-portal/input';
import { notification } from '@/utils/notification';
import apiUtil from '@/utils/api';
import AuthUtil from '@/utils/auth';
import EncryptUtils from '@/utils/encrypt';
import { ApiAuthLogin } from '@/utils/api.constant';
import { eResultCode } from '@/utils/enum';

export default function SalonLoginPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const params = useParams();
  const slug = params?.slug as string;

  const onFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const encryptedPassword = EncryptUtils.encrypt(password);
      const response = await apiUtil.post(ApiAuthLogin, {
        email,
        password: encryptedPassword,
        tenantSlug: slug,
      });

      const { dataResponse, data } = response || {};
      const returnCode = dataResponse?.returnCode;

      if (
        returnCode === eResultCode.SUCCESS ||
        returnCode === eResultCode.CREATED
      ) {
        const token = data?.accessToken || data?.token;
        if (token) AuthUtil.setToken(token);
        const role = data?.user?.role;
        notification.success('Login successful!');
        if (role === 'SALON_OWNER' || role === 'SALON_STAFF') {
          router.push(`/${slug}/owner/dashboard`);
        } else {
          router.push(`/${slug}`);
        }
      } else {
        notification.error(
          dataResponse?.description || 'Invalid email or password.',
        );
      }
    } catch {
      notification.error('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
      <header className="border-b border-border px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link
            href={`/${slug}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to {slug}
          </Link>
          <span className="font-display text-lg font-semibold">Fyncho</span>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-[400px]">
          <Surface className="p-8">
            <div className="mb-8 text-center">
              <h1 className="text-display text-xl font-semibold">
                Owner Portal
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Sign in to manage your salon
              </p>
            </div>

            <form onSubmit={onFinish} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-9"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="gold"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              <a href={`/${slug}`} className="text-azure hover:underline">
                Back to salon website
              </a>
            </p>
          </Surface>
        </div>
      </main>
    </div>
  );
}
