import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: '#16a34a',
          borderRadius: 7,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 0,
        }}
      >
        {/* Open book — two pages + spine */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 1,
          }}
        >
          {/* Left page */}
          <div
            style={{
              width: 10,
              height: 14,
              background: 'white',
              borderRadius: '2px 0 0 1px',
              opacity: 0.92,
            }}
          />
          {/* Spine */}
          <div
            style={{
              width: 1.5,
              height: 15,
              background: 'rgba(255,255,255,0.4)',
              borderRadius: 2,
            }}
          />
          {/* Right page */}
          <div
            style={{
              width: 10,
              height: 14,
              background: 'white',
              borderRadius: '0 2px 1px 0',
              opacity: 0.92,
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
