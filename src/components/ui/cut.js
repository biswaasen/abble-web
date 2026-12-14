import Image from 'next/image';

export default function Cut({ src, w, h, x, y, cw, ch, r, alt, width, sizes = '(max-width: 1068px) 420px, 300px', className, children }) {
  return (
    <div className={className ? `cut ${className}` : 'cut'} style={{ '--x': x, '--y': y, '--cw': cw, '--ch': ch, '--w': w, '--r': r, width }}>
      <Image src={src} width={w} height={h} alt={alt} sizes={sizes} />
      {children}
    </div>
  );
}
