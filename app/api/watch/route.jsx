/* eslint-disable @next/next/no-img-element */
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
  } catch {
    return null;
  }
}

// Timeout helper to guarantee fast sub-second rendering
function fetchWithTimeout(url, options = {}, timeoutMs = 2000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal })
    .then(res => {
      clearTimeout(timeoutId);
      return res;
    })
    .catch(() => {
      clearTimeout(timeoutId);
      return null;
    });
}

function WatchOgCard({
  episodeImage,
  themeColor,
  logoData,
  animeTitle,
  episodeTitle,
  watermarkLogo,
}) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        backgroundColor: '#050508',
        color: 'white',
        fontFamily: 'Inter, sans-serif',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Full Cover */}
      {episodeImage ? (
        <img
          src={episodeImage}
          alt={episodeTitle}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      ) : null}

      {/* Dark Gradient Overlay for the Player Look */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'linear-gradient(to top, rgba(5,5,8,0.95) 0%, rgba(5,5,8,0.6) 45%, rgba(5,5,8,0.3) 100%)',
        }}
      />

      {/* Center Play Button */}
      <div
        style={{
          position: 'absolute',
          top: '48%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '110px',
          height: '110px',
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          borderRadius: '50%',
          border: '3px solid rgba(255, 255, 255, 0.5)',
          boxShadow: `0 0 50px ${themeColor}90`,
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="white">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>

      {/* Bottom Bar Info */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '36px 60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}
      >
        {/* Now Playing + Anime Logo / Title */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '14px' }}>
          <div
            style={{
              backgroundColor: themeColor,
              padding: '5px 16px',
              borderRadius: '100px',
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'white',
              marginRight: '18px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              boxShadow: `0 0 24px ${themeColor}70`,
            }}
          >
            Now Playing
          </div>

          {logoData ? (
            <img
              src={logoData}
              alt={animeTitle}
              style={{
                height: '44px',
                maxWidth: '380px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.8))',
              }}
            />
          ) : (
            <h2
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '30px',
                fontWeight: 900,
                margin: 0,
                color: 'rgba(255,255,255,0.85)',
                textShadow: '0 2px 8px rgba(0,0,0,0.7)',
              }}
            >
              {animeTitle}
            </h2>
          )}
        </div>

        {/* Episode Title & Watermark Logo */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', width: '100%' }}>
          <h1
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: episodeTitle.length > 55 ? '38px' : episodeTitle.length > 35 ? '46px' : '54px',
              fontWeight: 900,
              margin: 0,
              lineHeight: 1.15,
              color: 'white',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              maxWidth: '860px',
              textShadow: '0 4px 14px rgba(0,0,0,0.9)',
            }}
          >
            {episodeTitle}
          </h1>

          {/* Watermark Branding Logo */}
          <img
            src={watermarkLogo}
            alt="Aniflix"
            style={{ height: '38px', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.6))', opacity: 0.9 }}
          />
        </div>

        {/* Progress Bar */}
        <div style={{ display: 'flex', width: '100%', height: '8px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '4px', marginTop: '26px', position: 'relative' }}>
          <div style={{ display: 'flex', position: 'absolute', top: 0, left: 0, height: '100%', width: '35%', backgroundColor: themeColor, borderRadius: '4px', boxShadow: `0 0 12px ${themeColor}` }}></div>
          <div style={{ display: 'flex', position: 'absolute', top: '-4px', left: '35%', width: '16px', height: '16px', backgroundColor: 'white', borderRadius: '50%', boxShadow: '0 0 10px rgba(0,0,0,0.6)' }}></div>
        </div>
      </div>
    </div>
  );
}

export async function GET(request) {
  let animeTitle = 'Anime';
  let themeColor = '#a855f7';
  let episodeTitle = 'Episode 1';
  let episodeImage = null;
  let logoData = null;
  const watermarkLogo = 'https://aniflix.uno/arise.png';
  let titleFont = null;
  let interFont = null;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const epString = searchParams.get('ep') || '1';

    if (!id) {
      return new Response('Not found', { status: 404 });
    }

    const anilistQuery = `
      query ($id: Int) {
        Media(id: $id, type: ANIME) {
          title {
            romaji
            english
            userPreferred
          }
          bannerImage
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

    // Parallel batch 1: AniList + AniZip + Fonts
    const [anilistRes, aniZipRes, fetchedTitleFont, fetchedInterFont] = await Promise.all([
      fetchWithTimeout('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: anilistQuery, variables: { id: parseInt(id, 10) } }),
      }, 2500).then(r => r && r.ok ? r.json() : null).catch(() => null),
      fetchWithTimeout(`https://api.ani.zip/mappings?anilist_id=${id}`, {}, 2000)
        .then(r => r && r.ok ? r.json() : null).catch(() => null),
      fetchFont('Outfit', 900, false),
      fetchFont('Inter', 500, false),
    ]);

    titleFont = fetchedTitleFont;
    interFont = fetchedInterFont;

    const media = anilistRes?.data?.Media;
    const aniZipData = aniZipRes;

    if (!media && !aniZipData) {
      return new Response('Not found', { status: 404 });
    }

    animeTitle =
      media?.title?.english ||
      media?.title?.romaji ||
      media?.title?.userPreferred ||
      aniZipData?.titles?.en ||
      aniZipData?.titles?.['x-jat'] ||
      aniZipData?.titles?.ja ||
      'Anime';

    themeColor = media?.coverImage?.color || '#a855f7';

    // 1. Resolve Episode Title via AniZip O(1) direct lookup
    const epData = aniZipData?.episodes?.[epString];
    let resolvedTitle = epData?.title?.en || epData?.title?.['x-jat'] || epData?.title?.ja || null;

    if (resolvedTitle) {
      if (!resolvedTitle.toLowerCase().startsWith('episode') && !resolvedTitle.toLowerCase().startsWith('ep ')) {
        episodeTitle = `Episode ${epString}: ${resolvedTitle}`;
      } else {
        episodeTitle = resolvedTitle;
      }
    } else {
      // Fallback: AniList streamingEpisodes with exact number matching
      if (media?.streamingEpisodes && media.streamingEpisodes.length > 0) {
        const match = media.streamingEpisodes.find(ep => {
          const numMatch = ep.title.match(/(?:Episode|Ep)\s*(\d+)/i);
          return numMatch && numMatch[1] === epString;
        });
        if (match?.title) episodeTitle = match.title;
      }
      if (!episodeTitle) episodeTitle = `Episode ${epString}`;
    }

    // 2. Parallel batch 2: Kitsu episode thumbnail & Anime-specific logo
    const kitsuId = aniZipData?.mappings?.kitsu_id;
    const [kitsuThumb, fetchedLogo] = await Promise.all([
      kitsuId
        ? fetchWithTimeout(`https://kitsu.io/api/edge/episodes?filter[mediaId]=${kitsuId}&filter[number]=${epString}`, {}, 1800)
            .then(r => r && r.ok ? r.json() : null)
            .then(d => d?.data?.[0]?.attributes?.thumbnail?.original || null)
            .catch(() => null)
        : Promise.resolve(null),
      fetchWithTimeout(`https://aniflix.uno/api/anime/logo?title=${encodeURIComponent(animeTitle)}`, {}, 1800)
        .then(r => r && r.ok ? r.json() : null)
        .then(d => d?.logo || null)
        .catch(() => null),
    ]);

    logoData = fetchedLogo;

    // 3. Resolve Episode Thumbnail with hierarchical fallback
    episodeImage = kitsuThumb;

    if (!episodeImage && media?.streamingEpisodes && media.streamingEpisodes.length > 0) {
      const match = media.streamingEpisodes.find(ep => {
        const numMatch = ep.title.match(/(?:Episode|Ep)\s*(\d+)/i);
        return numMatch && numMatch[1] === epString;
      });
      if (match?.thumbnail) episodeImage = match.thumbnail;
    }

    if (!episodeImage) {
      episodeImage = media?.bannerImage || media?.coverImage?.extraLarge;
    }
  } catch (error) {
    console.error('Error generating watch OG image:', error);
    return Response.redirect(new URL('https://aniflix.uno/arise.png').toString(), 302);
  }

  const fonts = [];
  if (titleFont) fonts.push({ name: 'Outfit', data: titleFont, weight: 900, style: 'normal' });
  if (interFont) fonts.push({ name: 'Inter', data: interFont, weight: 500, style: 'normal' });

  return new ImageResponse(
    <WatchOgCard
      episodeImage={episodeImage}
      themeColor={themeColor}
      logoData={logoData}
      animeTitle={animeTitle}
      episodeTitle={episodeTitle}
      watermarkLogo={watermarkLogo}
    />,
    {
      width: 1200,
      height: 630,
      fonts,
    }
  );
}
