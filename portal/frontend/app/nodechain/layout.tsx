'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { loadSession } from '../../lib/auth';
import { CabinetFrame } from '../../components/layout/cabinet-frame';

/**
 * NodeChain stays public. When an institution is signed in, the cabinet's
 * navigation stays around the journal so there is always a way back.
 */
export default function NodechainLayout({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    setSignedIn(Boolean(loadSession()));
  }, []);
  return <CabinetFrame chrome={signedIn}>{children}</CabinetFrame>;
}
