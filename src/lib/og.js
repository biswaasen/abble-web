import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { ogBackground } from '@/lib/content';

export const OG_SIZE = { width: 1200, height: 630 };

const dataUri = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString('base64')}`;
const pub = (...p) => path.join(process.cwd(), 'public', ...p);

export function ogImage({ kicker, title, cluster = 'rivals' }) {
  const size = title.length > 64 ? 52 : title.length > 42 ? 60 : 70;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#3f86e0' }}>
        <img src={dataUri(ogBackground(cluster), 'image/jpeg')} width={1200} height={630} alt="" style={{ position: 'absolute', inset: 0 }} />
        <img src={dataUri(pub('og', 'notch.png'), 'image/png')} width={444} height={57} alt="" style={{ position: 'absolute', top: 0, left: 378, borderRadius: '0 0 14px 14px' }} />
        <div
          style={{
            position: 'absolute', left: 56, right: 56, bottom: 56, display: 'flex', flexDirection: 'column', gap: 26,
            padding: '40px 46px 42px', borderRadius: 32, background: '#fff', color: '#1d1d1f',
            boxShadow: '0 30px 60px -30px rgba(16, 40, 100, 0.5)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img src={dataUri(pub('mascot.png'), 'image/png')} width={48} height={48} alt="" />
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -1 }}>abble</span>
            {kicker && (
              <span style={{ marginLeft: 8, padding: '6px 14px', borderRadius: 10, background: '#eef3ff', color: '#2f6bff', fontSize: 22, fontWeight: 600 }}>
                {kicker.toLowerCase()}
              </span>
            )}
            <span style={{ marginLeft: 'auto', fontSize: 22, color: '#86868b' }}>tryabble.com</span>
          </div>
          <div style={{ display: 'flex', fontSize: size, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2 }}>{title}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
