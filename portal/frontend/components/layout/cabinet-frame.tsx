'use client';

import type { ReactNode } from 'react';
import { CabinetSidebar } from './cabinet-sidebar';
import { CabinetRail } from './cabinet-rail';

/**
 * Cabinet frame: left navigation · content · right rail, centred as one block.
 * The rail mirrors the sidebar's width, so the content column sits exactly in
 * the middle of the page. The children keep the same position in the tree
 * whether or not the frame chrome is shown, so switching never remounts them.
 */
export function CabinetFrame({
  children,
  chrome = true,
}: {
  children: ReactNode;
  chrome?: boolean;
}) {
  return (
    <div className={chrome ? 'cabinet-layout' : 'cabinet-layout cabinet-layout--bare'}>
      {chrome && <CabinetSidebar />}
      <div className="dashboard-shell">{children}</div>
      {chrome && <CabinetRail />}
    </div>
  );
}
