'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Stagger } from '@/core/motion';
import { Button, Card, Field, PreviewMarker, TextInput } from '@/core/ui';

export const LoginForm = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Preview: no credentials leave the browser; the form only routes into the cabinet.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    router.replace('/cabinet');
  };

  return (
    <Stagger className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 py-20">
      <div data-stagger className="flex flex-col items-center gap-4 text-center">
        <img src="/brand/ast-mark-white.png" alt="" width={56} height={56} className="size-14" />
        <h1 className="text-3xl font-semibold tracking-tight">Institution sign-in</h1>
        <p className="text-muted-foreground">Access the AST cabinet with your institution ID and access token.</p>
        <PreviewMarker />
      </div>
      <Card data-stagger padding="lg">
        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <Field label="Institution ID">
            <TextInput name="institutionId" defaultValue="DEMO" autoComplete="username" required />
          </Field>
          <Field label="Access token" hint="mTLS / OIDC replace this in production (D6).">
            <TextInput name="token" type="password" defaultValue="demo-institution-token" autoComplete="current-password" required />
          </Field>
          <Button type="submit" size="lg" full disabled={isSubmitting}>
            {isSubmitting ? 'Opening cabinet…' : 'Sign in'}
          </Button>
        </form>
      </Card>
    </Stagger>
  );
};
