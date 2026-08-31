import { ImageResponse } from 'next/og';

export const runtime = 'edge';

// Helper to fetch TTF font from Google Fonts by tricking it into returning TTF instead of WOFF2
async function fetchFont(family, weight, italic = false) {
  try {
    const cssUrl = italic 
      ? `https://fonts.googleapis.com/css2?family=${family}:ital,wght@1,${weight}`
      : `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`;
    
    const cssRes = await fetch(cssUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1'
      }
    });
    const css = await cssRes.text();
    const resourceUrl = css.match(/url\(([^)]+)\)/)?.[1];
    if (!resourceUrl) return null;
    const res = await fetch(resourceUrl);
    return res.arrayBuffer();
  } catch (e) {
    return null;
  }
}

export async function GET() {
  try {
    const [titleFont, synopsisFont] = await Promise.all([
      fetchFont('Outfit', 900, false),
      fetchFont('Inter', 400, false)
    ]);

    const fonts = [];
    if (titleFont) fonts.push({ name: 'Outfit', data: titleFont, weight: 900, style: 'normal' });
    if (synopsisFont) fonts.push({ name: 'Inter', data: synopsisFont, weight: 400, style: 'normal' });

    const logoUrl = `https://v5.aniflix.uno/arise.png`;

    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            backgroundColor: '#050505',
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            position: 'relative',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: 'radial-gradient(circle at center, #ef4444 0%, #050505 50%)'
          }}
        >
          {/* Abstract background shapes */}
          <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: '60%', height: '60%', background: 'rgba(239, 68, 68, 0.2)', filter: 'blur(100px)', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '50%', height: '50%', background: 'rgba(239, 68, 68, 0.1)', filter: 'blur(100px)', borderRadius: '50%' }} />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              padding: '60px',
            }}
          >
            <img 
              src={logoUrl} 
              style={{ 
                height: '120px', 
                marginBottom: '40px',
                filter: 'drop-shadow(0 10px 20px rgba(239,68,68,0.3))' 
              }} 
            />
            
            <h1
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '72px',
                fontWeight: 900,
                letterSpacing: '-2px',
                margin: '0 0 20px 0',
                color: 'white',
                textShadow: '0 4px 20px rgba(0,0,0,0.8)',
                textAlign: 'center',
              }}
            >
              The Ultimate Anime Experience
            </h1>
            
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '32px',
                color: 'rgba(255, 255, 255, 0.7)',
                margin: '0',
                textAlign: 'center',
                maxWidth: '800px',
                lineHeight: 1.5,
              }}
            >
              Watch high quality anime with no interruptions. Track your progress, discover new shows, and more.
            </p>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts
      }
    );
  } catch (e) {
    return new Response('Failed to generate OG image', { status: 500 });
  }
}
