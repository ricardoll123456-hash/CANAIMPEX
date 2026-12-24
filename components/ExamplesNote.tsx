'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import type { Locale } from '@/lib/content';

/** Bottom of the footer, home page only: where the asterisks of the services row lead. */
export function ExamplesNote({ locale }: { locale: Locale }) {
  if (useSelectedLayoutSegment()) return null;
  return (
    <p id="note-exemples" className="foot-note" tabIndex={-1}>
      {locale === 'fr' ? '* Exemples illustrés avec des données fictives.' : '* Illustrated examples with fictional data.'}
    </p>
  );
}
