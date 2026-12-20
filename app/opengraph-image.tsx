import { ImageResponse } from 'next/og';
import { siteConfig } from '@/data/site';

export const alt = `${siteConfig.name} - ${siteConfig.role} Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#e8e4df',
          padding: '48px 56px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#262c35',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
            width: '100%',
            border: '2px solid #262c35',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '2px solid #262c35',
              backgroundColor: '#cebebe',
              padding: '18px 36px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <span
                style={{
                  backgroundColor: '#262c35',
                  color: '#e8e4df',
                  borderRadius: '999px',
                  padding: '4px 14px',
                  fontSize: 14,
                  fontFamily: 'monospace',
                  letterSpacing: '0.1em',
                }}
              >
                INDEX
              </span>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#262c35',
                  fontFamily: 'monospace',
                }}
              >
                {siteConfig.name} · {siteConfig.role}
              </span>
            </div>
            <span
              style={{
                fontSize: 16,
                color: '#262c35',
                fontFamily: 'monospace',
              }}
            >
              portfoliohrw-xi.vercel.app
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              padding: '40px 36px',
            }}
          >
            <div
              style={{
                fontSize: 52,
                fontWeight: 700,
                lineHeight: 1.05,
                color: '#12151a',
                letterSpacing: '-2px',
              }}
            >
              {siteConfig.hero.heading}
            </div>
            <div
              style={{
                fontSize: 22,
                color: '#4c5159',
                lineHeight: 1.45,
              }}
            >
              Systems developer specializing in high-reliability financial web reporting,
              database architecture, and automation pipelines.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              borderTop: '2px solid #262c35',
              padding: '20px 36px',
            }}
          >
            {['T-SQL', 'VB.NET', 'TypeScript', 'Next.js', 'React', 'Cypress'].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    border: '1px solid #262c35',
                    backgroundColor: '#dfd9d2',
                    padding: '6px 16px',
                    fontSize: 15,
                    fontFamily: 'monospace',
                    color: '#262c35',
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
