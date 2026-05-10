import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: 'linear-gradient(135deg, #16a34a 0%, #0f766e 100%)',
          borderRadius: 38,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Open book */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5 }}>
          {/* Left page */}
          <div
            style={{
              width: 56,
              height: 78,
              background: 'white',
              borderRadius: '10px 0 0 6px',
              opacity: 0.95,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              padding: '10px 8px',
              gap: 7,
            }}
          >
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  height: 3,
                  background: '#16a34a',
                  borderRadius: 2,
                  opacity: 0.4,
                }}
              />
            ))}
          </div>

          {/* Spine */}
          <div
            style={{
              width: 8,
              height: 84,
              background: 'rgba(255,255,255,0.3)',
              borderRadius: 4,
            }}
          />

          {/* Right page */}
          <div
            style={{
              width: 56,
              height: 78,
              background: 'white',
              borderRadius: '0 10px 6px 0',
              opacity: 0.95,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              padding: '10px 8px',
              gap: 7,
            }}
          >
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  height: 3,
                  background: '#16a34a',
                  borderRadius: 2,
                  opacity: 0.4,
                }}
              />
            ))}
          </div>
        </div>

        {/* Dollar sign badge */}
        <div
          style={{
            position: 'absolute',
            top: 28,
            right: 28,
            width: 32,
            height: 32,
            background: '#fbbf24',
            borderRadius: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            fontWeight: 900,
            color: '#92400e',
          }}
        >
          $
        </div>
      </div>
    ),
    { ...size },
  );
}
