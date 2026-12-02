import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Ronald Gustavo | Senior Frontend Engineer';

const stack = ['React', 'Next.js', 'TypeScript', 'React Native', 'Vue', 'Flutter'];

export function renderOgCard() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          backgroundColor: '#09090b',
          backgroundImage:
            'radial-gradient(circle at 18% 0%, rgba(56,189,248,0.14), transparent 45%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 22,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#38bdf8',
          }}
        >
          Section Head Frontend Engineer
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 20,
            fontSize: 92,
            fontWeight: 700,
            lineHeight: 1.05,
            color: '#fafafa',
          }}
        >
          Ronald Gustavo
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 18,
            maxWidth: 960,
            fontSize: 28,
            lineHeight: 1.45,
            color: '#a1a1aa',
          }}
        >
          Web architecture, offline-first mobile apps, and 10+ published Google Play products.
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 44, flexWrap: 'wrap' }}>
          {stack.map((item) => (
            <div
              key={item}
              style={{
                display: 'flex',
                padding: '10px 20px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.14)',
                backgroundColor: 'rgba(255,255,255,0.04)',
                fontSize: 22,
                color: '#e4e4e7',
              }}
            >
              {item}
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 48,
            fontSize: 24,
            color: '#71717a',
          }}
        >
          ronaldgustavo.my.id
        </div>
      </div>
    ),
    size
  );
}
