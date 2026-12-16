import type { Metadata } from 'next';
import { KA_TEXT } from '../../lib/i18n/ka-text';
import { getLocale } from '../../lib/i18n/server';

/**
 * Browser-tab title and description in the visitor's language. English source
 * text is the key (lib/i18n/ka-text.ts); anything without a Georgian entry stays English.
 */
export async function localizedMetadata(meta: Metadata): Promise<Metadata> {
  if ((await getLocale()) !== 'ka') return meta;
  const ka = (s: string) => KA_TEXT[s] ?? s;
  const out: Metadata = { ...meta };
  if (typeof meta.title === 'string') out.title = ka(meta.title);
  else if (meta.title && 'default' in meta.title) out.title = { ...meta.title, default: ka(meta.title.default) };
  if (typeof meta.description === 'string') out.description = ka(meta.description);
  return out;
}
