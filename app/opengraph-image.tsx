import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: 'linear-gradient(135deg, #14532d 0%, #166534 40%, #0f766e 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px 100px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.06) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.06) 40px)',
          }}
        />

        {/* Decorative glow circles */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            background: 'rgba(134,239,172,0.12)',
            borderRadius: 250,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -80,
            left: 600,
            width: 350,
            height: 350,
            background: 'rgba(45,212,191,0.10)',
            borderRadius: 175,
          }}
        />

        {/* Logo mark */}
        <div
          style={{
            width: 80,
            height: 80,
            background: 'white',
            borderRadius: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 36,
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          }}
        >
          {/* Book icon representation */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3 }}>
            <div
              style={{
                width: 24,
                height: 36,
                background: '#16a34a',
                borderRadius: '4px 0 0 3px',
              }}
            />
            <div
              style={{
                width: 4,
                height: 38,
                background: '#0f766e',
                borderRadius: 2,
              }}
            />
            <div
              style={{
                width: 24,
                height: 36,
                background: '#16a34a',
                borderRadius: '0 4px 3px 0',
              }}
            />
          </div>
        </div>

        {/* Badge */}
        <div
          style={{
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#86efac',
            fontSize: 16,
            fontWeight: 600,
            padding: '6px 16px',
            borderRadius: 100,
            marginBottom: 24,
            letterSpacing: 1,
          }}
        >
          FREE EDUCATIONAL RESOURCE
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 62,
            fontWeight: 800,
            color: 'white',
            lineHeight: 1.1,
            marginBottom: 24,
            maxWidth: 700,
          }}
        >
          Bookkeeping at Tsholotsho Institutions
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 24,
            color: '#bbf7d0',
            maxWidth: 620,
            lineHeight: 1.5,
            marginBottom: 48,
          }}
        >
          Master financial record-keeping for schools, tuckshops, and community projects.
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 40 }}>
          {[
            { value: '6', label: 'Learning Modules' },
            { value: '5+', label: 'Interactive Tools' },
            { value: '8', label: 'Quiz Questions' },
          ].map((stat) => (
            <div key={stat.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 36, fontWeight: 900, color: 'white' }}>{stat.value}</span>
              <span style={{ fontSize: 14, color: '#86efac', letterSpacing: 0.5 }}>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Right-side cash book preview */}
        <div
          style={{
            position: 'absolute',
            right: 80,
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 20,
            padding: '28px 32px',
            width: 280,
            display: 'flex',
            flexDirection: 'column',
            gap: 0,
          }}
        >
          <div
            style={{
              color: '#86efac',
              fontSize: 13,
              fontWeight: 600,
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                background: '#4ade80',
                borderRadius: 4,
              }}
            />
            Cash Book
          </div>

          {/* Table header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 10,
              paddingBottom: 8,
              borderBottom: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            {['Details', 'In', 'Out'].map((h) => (
              <span key={h} style={{ color: '#6ee7b7', fontSize: 12, fontWeight: 600 }}>
                {h}
              </span>
            ))}
          </div>

          {/* Rows */}
          {[
            { d: 'Sales', i: '$50', o: '' },
            { d: 'Stock', i: '', o: '$30' },
            { d: 'Fees', i: '$120', o: '' },
            { d: 'Wages', i: '', o: '$80' },
          ].map((row, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '6px 0',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <span style={{ color: 'white', fontSize: 13 }}>{row.d}</span>
              <span style={{ color: '#86efac', fontSize: 13, fontWeight: 600 }}>{row.i}</span>
              <span style={{ color: '#fca5a5', fontSize: 13, fontWeight: 600 }}>{row.o}</span>
            </div>
          ))}

          {/* Balance */}
          <div
            style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: '1px solid rgba(255,255,255,0.2)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ color: '#86efac', fontSize: 13 }}>Balance</span>
            <span style={{ color: 'white', fontSize: 18, fontWeight: 900 }}>$60</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
