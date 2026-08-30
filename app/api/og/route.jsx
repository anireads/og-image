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

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const id = searchParams.get('id');

    if (type === 'anime' && id) {
      // Fetch data and fonts in parallel
      const query = `
        query ($id: Int) {
          Media(id: $id, type: ANIME) {
            title {
              romaji
              english
              userPreferred
            }
            description(asHtml: false)
            bannerImage
            coverImage {
              extraLarge
              color
            }
            averageScore
            episodes
            status
            format
            seasonYear
          }
        }
      `;

      const [res, titleFont, synopsisFont] = await Promise.all([
        fetch('https://graphql.anilist.co', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, variables: { id: parseInt(id, 10) } }),
        }),
        fetchFont('Outfit', 900, false),
        fetchFont('Inter', 400, true)
      ]);

      if (res.ok) {
        const json = await res.json();
        const media = json?.data?.Media;

        if (media) {
          const title = media.title.english || media.title.romaji || media.title.userPreferred || 'Anime';
          const themeColor = media.coverImage?.color || '#ffffff';
          let description = media.description || '';
          
          description = description.replace(/<[^>]+>/g, '');
          
          if (description.length > 150) {
            description = description.slice(0, 147) + '...';
          }

          const bannerImage = media.bannerImage || media.coverImage?.extraLarge;
          const posterImage = media.coverImage?.extraLarge;
          
          const rating = media.averageScore ? `${media.averageScore}%` : 'N/A';
          const episodes = media.episodes ? `${media.episodes} EPS` : '? EPS';
          const format = media.format ? media.format.replace('_', ' ') : 'TV';
          const year = media.seasonYear || '';
          
          const logoUrl = `https://v5.aniflix.uno/arise.png`;
          
          const fonts = [];
          if (titleFont) fonts.push({ name: 'Outfit', data: titleFont, weight: 900, style: 'normal' });
          if (synopsisFont) fonts.push({ name: 'Inter', data: synopsisFont, weight: 400, style: 'italic' });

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
                }}
              >
                {bannerImage && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -20,
                      left: -20,
                      right: -20,
                      bottom: -20,
                      display: 'flex',
                    }}
                  >
                    <img
                      src={bannerImage}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'blur(4px)',
                        opacity: 0.5,
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: 'linear-gradient(to right, rgba(5,5,5,1) 0%, rgba(5,5,5,0.7) 40%, rgba(5,5,5,0.4) 100%)',
                      }}
                    />
                  </div>
                )}

                {/* Absolute Branding at Bottom Right: Watch Anime Online on Aniflix LOGO */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '40px',
                    right: '60px',
                    display: 'flex',
                    alignItems: 'center',
                    zIndex: 2,
                  }}
                >
                  <div
                    style={{
                      fontSize: '24px',
                      fontWeight: 500,
                      color: 'rgba(255, 255, 255, 0.6)',
                      marginRight: '16px',
                      marginTop: '4px'
                    }}
                  >
                    Watch anime online on
                  </div>
                  <img 
                    src={logoUrl} 
                    style={{ height: '48px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} 
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    width: '100%',
                    height: '100%',
                    padding: '60px 80px 80px 80px',
                    alignItems: 'center',
                    zIndex: 1,
                  }}
                >
                  {posterImage && (
                    <div
                      style={{
                        display: 'flex',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        marginRight: '60px',
                        border: '2px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: `0 0 60px ${themeColor}40`,
                        marginBottom: '40px', 
                      }}
                    >
                      <img
                        src={posterImage}
                        style={{
                          width: '320px',
                          height: '460px',
                          objectFit: 'cover',
                        }}
                      />
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      flex: 1,
                      height: '100%',
                      paddingBottom: '40px',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', color: 'rgba(255,255,255,0.9)', fontSize: '24px', fontWeight: 600 }}>
                      <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', padding: '6px 20px', borderRadius: '100px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                        ⭐ {rating}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', padding: '6px 20px', borderRadius: '100px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                        {format}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', padding: '6px 20px', borderRadius: '100px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                        {episodes}
                      </div>
                      {year && (
                        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', padding: '6px 20px', borderRadius: '100px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                          {year}
                        </div>
                      )}
                    </div>

                    <h1
                      style={{
                        fontFamily: 'Outfit, sans-serif',
                        fontSize: title.length > 30 ? '64px' : '80px',
                        fontWeight: 900,
                        letterSpacing: '-2px',
                        margin: '0 0 24px 0',
                        lineHeight: 1.1,
                        color: themeColor,
                        textShadow: '0 4px 10px rgba(0,0,0,0.5)',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {title}
                    </h1>
                    
                    <p
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '28px',
                        fontStyle: 'italic',
                        lineHeight: 1.6,
                        color: 'rgba(255, 255, 255, 0.8)',
                        margin: '0 0 20px 0',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {description}
                    </p>
                  </div>
                </div>
              </div>
            ),
            {
              width: 1200,
              height: 630,
              fonts
            }
          );
        }
      }
    }

    return new Response('Not found', { status: 404 });
  } catch (e) {
    // Default redirect to site image
    return Response.redirect(new URL(`https://v5.aniflix.uno/arise.png`).toString(), 302);
  }
}
