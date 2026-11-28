import { C } from '@/og/brand';

// One layout for every link preview. WhatsApp on phones crops the image to a small square from
// the middle, so everything that matters sits in a centred column. On wide previews (WhatsApp
// desktop, X, Facebook, LinkedIn) the photo shows on both sides of that column.

export type CardProps = {
  photo: string;
  mark: string;
  word: string;
  title: string;
  sub: string;
  price?: { amount: string; unit: string };
};

const COL = 600;
const LEFT = (1200 - COL) / 2;

export function PreviewCard({ photo, mark, word, title, sub, price }: CardProps) {
  const long = title.length > 22;
  return (
    <div style={{ width: 1200, height: 630, display: 'flex', position: 'relative', background: C.ink }}>
      <img src={photo} alt="" width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0, width: 1200, height: 630, objectFit: 'cover' }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1200, height: 630, display: 'flex', background: 'rgba(15,30,21,0.28)' }} />

      {/* The centred column: solid enough that the words stay crisp at thumbnail size. */}
      <div style={{ position: 'absolute', left: LEFT, top: 0, width: COL, height: 630, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(15,30,21,0.93)', borderLeft: `4px solid ${C.gold}`, borderRight: `4px solid ${C.gold}`, padding: '0 44px', boxSizing: 'border-box' }}>
        <img src={mark} alt="" width={price ? 92 : 118} height={price ? 80 : 103} />
        <img src={word} alt="" width={price ? 230 : 290} height={price ? 36 : 45} style={{ marginTop: 18 }} />

        <div style={{ display: 'flex', textAlign: 'center', justifyContent: 'center', marginTop: price ? 30 : 38, fontFamily: 'Serif', fontWeight: 700, fontSize: price ? (long ? 56 : 66) : 72, lineHeight: 0.98, color: C.cream, letterSpacing: -0.5 }}>
          {title}
        </div>
        <div style={{ display: 'flex', textAlign: 'center', justifyContent: 'center', marginTop: 18, fontFamily: 'Sans', fontWeight: 800, fontSize: 27, color: price ? C.cream : C.goldLight }}>
          {sub}
        </div>

        {price && (
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 28, padding: '12px 30px', borderRadius: 999, background: C.gold }}>
            <span style={{ fontFamily: 'Sans', fontWeight: 800, fontSize: 52, lineHeight: 1, color: C.green }}>{price.amount}</span>
            <span style={{ fontFamily: 'Sans', fontWeight: 800, fontSize: 24, color: C.green }}>{price.unit}</span>
          </div>
        )}
      </div>
    </div>
  );
}
