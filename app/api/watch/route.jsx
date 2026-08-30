import { ImageResponse } from 'next/og';

export const runtime = 'edge';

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
    const id = searchParams.get('id');
    const epString = searchParams.get('ep') || '1';

    if (id) {
      const query = `
        query ($id: Int) {
          Media(id: $id, type: ANIME) {
            title {
              romaji
              english
              userPreferred
            }
            coverImage {
              extraLarge
              color
            }
            streamingEpisodes {
              title
              thumbnail
            }
          }
        }
      `;

      const [res, titleFont, interFont] = await Promise.all([
        fetch('https://graphql.anilist.co', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, variables: { id: parseInt(id, 10) } }),
        }),
        fetchFont('Outfit', 900, false),
        fetchFont('Inter', 500, false)
      ]);

      if (res.ok) {
        const json = await res.json();
        const media = json?.data?.Media;

        if (media) {
          const animeTitle = media.title.english || media.title.romaji || media.title.userPreferred || 'Anime';
          const themeColor = media.coverImage?.color || '#a855f7';
          
          let episodeImage = media.coverImage?.extraLarge; // fallback to poster
          let episodeTitle = `Episode ${epString}`;
          
          if (media.streamingEpisodes && media.streamingEpisodes.length > 0) {
             const targetEp = media.streamingEpisodes.find(ep => 
                ep.title.toLowerCase().includes(`episode ${epString}`) || 
                ep.title.toLowerCase().includes(`ep ${epString}`) ||
                ep.title.toLowerCase().includes(` - ${epString}`)
             );
             if (targetEp) {
                 episodeImage = targetEp.thumbnail;
                 episodeTitle = targetEp.title;
             } else {
                 // Try parsing exact number if title format varies
                 const match = media.streamingEpisodes.find(ep => {
                     const numMatch = ep.title.match(/Episode\s+(\d+)/i);
                     if (numMatch && numMatch[1] === epString) return true;
                     return false;
                 });
                 if (match) {
                     episodeImage = match.thumbnail;
                     episodeTitle = match.title;
                 }
             }
          }

          const logoUrl = `https://v5.aniflix.uno/arise.png`;
          
          const fonts = [];
          if (titleFont) fonts.push({ name: 'Outfit', data: titleFont, weight: 900, style: 'normal' });
          if (interFont) fonts.push({ name: 'Inter', data: interFont, weight: 500, style: 'normal' });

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
                  overflow: 'hidden',
                }}
              >
                {/* Background Full Cover */}
                <img
                  src={episodeImage}
                  style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                
                {/* Dark Gradient Overlay for the Player Look */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.2) 100%)',
                  }}
                />

                {/* Big Center Play Button */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '120px',
                    height: '120px',
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '50%',
                    border: '4px solid rgba(255, 255, 255, 0.5)',
                    backdropFilter: 'blur(8px)',
                    boxShadow: `0 0 40px ${themeColor}80`,
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>

                {/* Bottom Bar Info */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '40px 60px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                    <div
                      style={{
                        backgroundColor: themeColor,
                        padding: '4px 16px',
                        borderRadius: '100px',
                        fontSize: '20px',
                        fontWeight: 'bold',
                        color: 'white',
                        marginRight: '16px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                      }}
                    >
                      Now Playing
                    </div>
                    <h2
                      style={{
                        fontFamily: 'Outfit, sans-serif',
                        fontSize: '32px',
                        fontWeight: 900,
                        margin: 0,
                        color: 'rgba(255,255,255,0.8)',
                      }}
                    >
                      {animeTitle}
                    </h2>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', width: '100%' }}>
                      <h1
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '56px',
                          fontWeight: 900,
                          margin: 0,
                          lineHeight: 1.1,
                          color: 'white',
                          display: '-webkit-box',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          width: '800px',
                        }}
                      >
                        {episodeTitle}
                      </h1>
                      
                      {/* Logo */}
                      <img 
                        src={logoUrl} 
                        style={{ height: '40px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} 
                      />
                  </div>
                  
                  {/* Fake Progress Bar */}
                  <div style={{ display: 'flex', width: '100%', height: '8px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '4px', marginTop: '30px', position: 'relative' }}>
                      <div style={{ display: 'flex', position: 'absolute', top: 0, left: 0, height: '100%', width: '35%', backgroundColor: themeColor, borderRadius: '4px' }}></div>
                      <div style={{ display: 'flex', position: 'absolute', top: '-4px', left: '35%', width: '16px', height: '16px', backgroundColor: 'white', borderRadius: '50%', boxShadow: '0 0 10px rgba(0,0,0,0.5)' }}></div>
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
    return Response.redirect(new URL(`https://v5.aniflix.uno/arise.png`).toString(), 302);
  }
}
