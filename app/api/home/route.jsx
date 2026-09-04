import { ImageResponse } from 'next/og';
import {
  demonslayerPoster,
  onepiecePoster,
  narutoPoster,
  dragonballPoster,
  deathnotePoster,
} from './posterAssets';
import { HOME_OG_PNG_BASE64 } from './staticImage';

export const runtime = 'nodejs';

// Helper to fetch TTF font from Google Fonts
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

export async function generateDynamicOgImage() {
  const [titleFont, bodyFont] = await Promise.all([
    fetchFont('Outfit', 900, false),
    fetchFont('Inter', 600, false)
  ]);

  const fonts = [];
  if (titleFont) fonts.push({ name: 'Outfit', data: titleFont, weight: 900, style: 'normal' });
  if (bodyFont) fonts.push({ name: 'Inter', data: bodyFont, weight: 600, style: 'normal' });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: '#060608',
          color: 'white',
          fontFamily: 'Inter, sans-serif',
          position: 'relative',
          overflow: 'hidden',
          padding: '42px 48px 36px 48px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Deep Ruby Ambient Lighting from Top-Left behind Logo */}
        <div
          style={{
            position: 'absolute',
            top: '-140px',
            left: '-80px',
            width: '680px',
            height: '460px',
            background: 'radial-gradient(ellipse at center, rgba(229, 9, 17, 0.45) 0%, rgba(229, 9, 17, 0.12) 50%, rgba(6, 6, 8, 0) 75%)',
          }}
        />

        {/* Ambient Glow behind the Poster Carousel */}
        <div
          style={{
            position: 'absolute',
            top: '50px',
            right: '20px',
            width: '700px',
            height: '500px',
            background: 'radial-gradient(circle at center, rgba(229, 9, 17, 0.24) 0%, rgba(6, 6, 8, 0) 70%)',
          }}
        />

        {/* Outer Inset Frame */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        />

        {/* ── LEFT COLUMN: HERO INFORMATION ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '480px',
            height: '100%',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          {/* Top Section: Logo & Eyebrow */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            {/* Aniflix Red SVG Logo with Ambient Backlight */}
            <div style={{ display: 'flex', position: 'relative', marginBottom: '16px' }}>
              <div
                style={{
                  position: 'absolute',
                  top: '0px',
                  left: '0px',
                  width: '320px',
                  height: '80px',
                  background: 'radial-gradient(ellipse at center, rgba(229, 9, 17, 0.5) 0%, rgba(6, 6, 8, 0) 70%)',
                }}
              />
              <svg
                viewBox="0 0 300 85.875"
                width="300"
                height="86"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M85.04824,1.68733c4.38237,0.03322 8.76489,0.04244 13.14727,0.02765c0.20405,7.91907 0.02915,16.65362 0.0293,24.62666l-0.0085,46.8939l0.00176,1.7367c-1.18052,0.22788 -4.0875,0.31507 -5.4583,0.3942l-8.89189,0.55482l-7.01631,-19.42402c-2.48657,-6.78369 -5.19067,-13.84742 -7.55112,-20.64678l0.01069,41.1904c-3.17783,0.03869 -10.09146,0.67733 -13.18418,1.10685l-0.02974,-76.40672l13.38618,-0.01735c1.65454,4.03237 3.57319,9.96503 5.10981,14.2176c3.65596,9.94142 7.13218,19.94791 10.42676,30.01492c-0.1415,-4.7095 0.00762,-10.18586 0.01084,-14.95309z"
                  fill="#e50911"
                />
                <path
                  d="M16.86929,1.79533c4.22124,0.14029 10.04458,0.06274 14.25264,-0.02644c1.36025,6.96175 3.17607,14.48639 4.71504,21.48359l7.30576,33.49125l2.7498,12.47532c0.7021,3.10396 1.56577,6.57222 2.10776,9.6901c-4.33535,0.4644 -8.67422,0.89465 -13.01646,1.29076c-0.33032,-1.17778 -0.77124,-3.68925 -1.03345,-4.95159l-2.17134,-10.64923l-3.32534,0.30305c-3.79702,0.27521 -7.83926,0.75045 -11.65884,1.12282c-0.20098,1.72483 -0.70415,4.1601 -1.01294,5.90691c-0.60674,3.49626 -1.23743,6.98826 -1.89214,10.47587c-4.1249,0.5661 -9.08033,1.25164 -13.16835,1.65331c0.62213,-2.87901 1.16435,-6.21055 1.75384,-9.16913l4.94468,-25.01761zM19.10845,53.38846c1.76074,-0.0721 3.3457,-0.21513 5.09502,-0.3712c1.32598,-0.16017 4.10522,-0.41853 5.41904,-0.42205l-3.88037,-18.94833c-0.20156,-0.98155 -1.37358,-7.0734 -1.70054,-7.63511c-0.94922,6.38655 -2.45625,12.94353 -3.53672,19.32993c-0.41733,2.4662 -1.12529,5.60899 -1.39644,8.04675z"
                  fill="#e50911"
                />
                <path
                  d="M253.73438,1.82171c4.52344,0.01546 9.04688,0.00245 13.57031,-0.03904c0.36475,0.81194 0.75293,1.88002 1.04443,2.73059c2.07568,6.07686 4.7959,12.17888 6.73535,18.28142c1.27002,-2.57772 2.30566,-5.81166 3.43359,-8.52038c1.72266,-4.13881 3.26074,-8.34745 5.0376,-12.47387c4.6377,0.13353 9.90381,0.03135 14.58105,-0.00909c-0.76172,2.08889 -1.91602,4.64971 -2.80371,6.74106l-5.28809,12.37728c-2.64111,6.20102 -5.39795,13.40793 -8.18848,19.41801l13.7124,35.48718c0.89502,2.36068 1.76367,4.73148 2.67041,7.08689c0.22559,0.58237 0.63867,1.06479 0.1626,1.58297l-0.7749,-0.0806c-3.35742,-0.82153 -9.9082,-1.66196 -13.54102,-2.25766c-2.47998,-7.03105 -5.40527,-13.99528 -8.00244,-20.99043c-0.46436,-1.25193 -1.01074,-2.45667 -1.45605,-3.72604c-3.07324,7.483 -6.28271,14.95881 -9.2915,22.45514c-3.41748,-0.11518 -9.71631,-0.99987 -13.28906,-1.38411l16.51172,-38.35227c-1.82959,-5.13418 -4.06934,-10.606 -6.06738,-15.69578z"
                  fill="#e50911"
                />
                <path
                  d="M139.04355,1.73293c3.28008,-0.17071 8.13223,-0.02068 11.52773,-0.02027l24.50098,-0.02052l0.00293,12.23807l-23.05371,0.00674l0.01025,17.26806l18.17871,-0.0104l-0.00146,12.31808l-6.47461,0.01172l-11.71143,-0.00205l-0.01318,29.6175c-4.31396,-0.00161 -8.62793,0.04763 -12.94072,0.14786c-0.18882,-7.91559 -0.02666,-16.49709 -0.02637,-24.45503z"
                  fill="#e50911"
                />
                <path
                  d="M196.15723,1.68426l0.37061,0.02415c0.39111,0.51261 0.19922,6.03648 0.19775,7.03167l0.00146,13.16537l0.01172,40.33165c7.35791,0.39816 14.61328,0.73155 21.97998,1.26175c0.24609,3.38386 -0.01904,8.42513 0.12598,12.14428c-3.84961,-0.11269 -7.74902,-0.5154 -11.60596,-0.71719c-3.35449,-0.26158 -6.64453,-0.30437 -9.97119,-0.48286c-4.64062,-0.24883 -8.8916,-0.44608 -13.5293,-0.46044l0.00586,-72.28311c4.13672,0.03011 8.2749,0.02503 12.41309,-0.01526z"
                  fill="#e50911"
                />
                <path
                  d="M229.35352,1.77704c4.25098,0.04332 8.55469,0.00538 12.81006,-0.00267c0.13037,2.25712 0.02051,5.63286 0.01758,7.943l-0.00732,15.0923c-0.00293,17.44684 -0.15674,35.13562 0.03369,52.56488c-2.11084,-0.02227 -4.48828,-0.29822 -6.61377,-0.46689c-1.97021,-0.15622 -4.31836,-0.23257 -6.24023,-0.55262c0.10986,-8.99782 0.01172,-18.20462 0.01172,-27.21622z"
                  fill="#e50911"
                />
                <path
                  d="M112.3333,1.72072c4.37314,0.05789 8.74687,0.04251 13.11943,-0.04609c0.10942,5.18467 0.02974,10.61044 0.02886,15.8128l-0.0019,28.32102l-0.01362,18.90305c-0.00308,2.70711 0.15498,6.22052 0.00659,8.83457c-0.23306,0.26305 -0.37119,0.18802 -0.80596,0.21864c-2.50107,0.01861 -4.88892,0.07562 -7.3853,0.20399c-1.64224,0.08441 -3.27656,-0.00029 -4.94019,0.1571z"
                  fill="#e50911"
                />
              </svg>
            </div>

            {/* Netflix-Style Top 10 Ribbon */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: 'rgba(229, 9, 17, 0.16)',
                border: '1px solid rgba(229, 9, 17, 0.45)',
                borderRadius: '6px',
                padding: '5px 12px',
                gap: '8px',
                marginBottom: '14px',
              }}
            >
              <div
                style={{
                  backgroundColor: '#e50914',
                  color: 'white',
                  fontSize: '11px',
                  fontWeight: 900,
                  padding: '2px 5px',
                  borderRadius: '3px',
                  letterSpacing: '1px',
                }}
              >
                TOP 10
              </div>
              <span
                style={{
                  color: '#ff9090',
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '1.2px',
                  textTransform: 'uppercase',
                }}
              >
                #1 Streaming Anime Platform
              </span>
            </div>

            {/* Big Bold Headline */}
            <h1
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '46px',
                fontWeight: 900,
                letterSpacing: '-1.5px',
                lineHeight: 1.08,
                margin: '0 0 14px 0',
                color: '#ffffff',
                textShadow: '0 4px 20px rgba(0,0,0,0.95)',
              }}
            >
              Unlimited Anime. All in One Place.
            </h1>

            {/* Description naming the requested shows */}
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '18px',
                color: 'rgba(255, 255, 255, 0.76)',
                margin: '0 0 18px 0',
                lineHeight: 1.45,
                maxWidth: '460px',
              }}
            >
              Stream Naruto, One Piece, Demon Slayer, Death Note, Dragon Ball, and thousands more in 4K Ultra HD.
            </p>
            {/* Feature Highlights */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '13px', color: '#22c55e', fontWeight: 800 }}>✓</span>
                <span style={{ fontSize: '13px', color: '#cbd5e1', fontWeight: 700 }}>Simulcast Releases</span>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '12px' }}>•</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '13px', color: '#38bdf8', fontWeight: 800 }}>⚡</span>
                <span style={{ fontSize: '13px', color: '#cbd5e1', fontWeight: 700 }}>Ultra-Fast CDN</span>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '12px' }}>•</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '13px', color: '#f59e0b', fontWeight: 800 }}>★</span>
                <span style={{ fontSize: '13px', color: '#cbd5e1', fontWeight: 700 }}>10,000+ Episodes</span>
              </div>
            </div>
          </div>

          {/* Bottom Left Controls: Specs & Watch Button */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
            {/* Streaming Badges */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: '4px',
                  padding: '4px 9px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#ffffff',
                  letterSpacing: '0.8px',
                }}
              >
                4K ULTRA HD
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: '4px',
                  padding: '4px 9px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#ffffff',
                  letterSpacing: '0.8px',
                }}
              >
                SUB & DUB
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: '4px',
                  padding: '4px 9px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#ffffff',
                  letterSpacing: '0.8px',
                }}
              >
                MULTI-AUDIO
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(229, 9, 17, 0.16)',
                  border: '1px solid rgba(229, 9, 17, 0.45)',
                  borderRadius: '4px',
                  padding: '4px 9px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#ff8a8a',
                  letterSpacing: '0.8px',
                }}
              >
                ANILIST SYNC
              </div>
            </div>

            {/* Netflix-style CTA Button + Domain */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#e50914',
                  borderRadius: '8px',
                  padding: '10px 22px',
                  boxShadow: '0 4px 20px rgba(229, 9, 20, 0.55)',
                }}
              >
                <span style={{ fontSize: '15px', fontWeight: 900, color: 'white', letterSpacing: '0.5px' }}>
                  ► START STREAMING
                </span>
              </div>
              <span
                style={{
                  color: 'rgba(255, 255, 255, 0.45)',
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '1px',
                }}
              >
                v5.aniflix.uno
              </span>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN: AUTHENTIC REALTIME POSTER CAROUSEL ── */}
        <div
          style={{
            display: 'flex',
            position: 'relative',
            width: '620px',
            height: '490px',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Card 1: Death Note (Far Left Back) */}
          <div
            style={{
              position: 'absolute',
              left: '10px',
              top: '75px',
              width: '175px',
              height: '260px',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow: '0 14px 32px rgba(0,0,0,0.9)',
              display: 'flex',
              opacity: 0.78,
            }}
          >
            <img
              src={deathnotePoster}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                top: '8px',
                left: '8px',
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '4px',
                padding: '2px 7px',
                fontSize: '10px',
                fontWeight: 800,
                color: 'white',
              }}
            >
              TOP 5
            </div>
          </div>

          {/* Card 5: Naruto (Far Right Back) */}
          <div
            style={{
              position: 'absolute',
              left: '435px',
              top: '75px',
              width: '175px',
              height: '260px',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow: '0 14px 32px rgba(0,0,0,0.9)',
              display: 'flex',
              opacity: 0.78,
            }}
          >
            <img
              src={narutoPoster}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                backgroundColor: '#f97316',
                borderRadius: '4px',
                padding: '2px 7px',
                fontSize: '10px',
                fontWeight: 900,
                color: 'white',
              }}
            >
              NARUTO
            </div>
          </div>

          {/* Card 2: Dragon Ball (Mid-Left Layer) */}
          <div
            style={{
              position: 'absolute',
              left: '95px',
              top: '48px',
              width: '195px',
              height: '295px',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              boxShadow: '0 16px 36px rgba(0,0,0,0.9)',
              display: 'flex',
              opacity: 0.92,
            }}
          >
            <img
              src={dragonballPoster}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                top: '8px',
                left: '8px',
                backgroundColor: '#f59e0b',
                borderRadius: '4px',
                padding: '2px 7px',
                fontSize: '10px',
                fontWeight: 900,
                color: 'black',
              }}
            >
              DRAGON BALL
            </div>
          </div>

          {/* Card 4: One Piece (Mid-Right Layer - Over Naruto) */}
          <div
            style={{
              position: 'absolute',
              left: '330px',
              top: '48px',
              width: '200px',
              height: '295px',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              boxShadow: '0 16px 36px rgba(0,0,0,0.9)',
              display: 'flex',
              opacity: 0.94,
            }}
          >
            <img
              src={onepiecePoster}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                borderRadius: '4px',
                padding: '2px 7px',
                fontSize: '10px',
                fontWeight: 800,
                color: '#38bdf8',
              }}
            >
              EP 1100+
            </div>
          </div>

          {/* Card 3: Demon Slayer (CENTER HERO CARD - Elevated & Glowing) */}
          <div
            style={{
              position: 'absolute',
              left: '192px',
              top: '18px',
              width: '236px',
              height: '355px',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '2.5px solid #e50914',
              boxShadow: '0 0 42px rgba(229, 9, 20, 0.7), 0 22px 55px rgba(0,0,0,0.95)',
              display: 'flex',
            }}
          >
            <img
              src={demonslayerPoster}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {/* Top Red Badge */}
            <div
              style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                backgroundColor: '#e50914',
                borderRadius: '5px',
                padding: '4px 10px',
                fontSize: '11px',
                fontWeight: 900,
                color: 'white',
                letterSpacing: '0.8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.6)',
              }}
            >
              🔥 #1 TRENDING
            </div>
            {/* Bottom Dark Gradient Fade */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '75px',
                background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 100%)',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '10px 14px',
              }}
            >
              <span style={{ fontSize: '13px', fontWeight: 800, color: 'white' }}>
                DEMON SLAYER
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, stale-while-revalidate=86400, immutable',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
}

let staticBufferCache = null;

export async function GET(request) {
  try {
    const { searchParams } = new URL(request?.url || 'http://localhost');
    const isDynamic = searchParams.get('dynamic') === 'true';

    if (!isDynamic && HOME_OG_PNG_BASE64) {
      if (!staticBufferCache) {
        staticBufferCache = Buffer.from(HOME_OG_PNG_BASE64, 'base64');
      }
      return new Response(staticBufferCache, {
        status: 200,
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, stale-while-revalidate=86400, immutable',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }
  } catch (e) {
    // fallback to dynamic generator below
  }

  return generateDynamicOgImage();
}

export const HEAD = GET;
