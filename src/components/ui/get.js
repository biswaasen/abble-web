'use client';

import AppleMark from '@/components/ui/applemark';
import { SITE } from '@/lib/site';

export default function Get() {
  function show() {
    document.getElementById('open').scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <a className="gbtn white" href={SITE.download} download onClick={show}>
      <AppleMark size={18} />download the app instead
    </a>
  );
}
