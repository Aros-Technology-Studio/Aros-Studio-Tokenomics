import { cookies } from 'next/headers';

/**
 * Two candidate portal looks, side by side until the owner picks one
 * (owner direction 2026-12-03): 'kerrfield' (black hole) and 'sluice'
 * (dot-matrix event streams). Chosen by the `portal-look` cookie; presentation only.
 */
export type Look = 'kerrfield' | 'sluice';

export async function getLook(): Promise<Look> {
  return (await cookies()).get('portal-look')?.value === 'sluice' ? 'sluice' : 'kerrfield';
}
