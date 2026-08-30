const query = `
  query {
    Media(id: 151970, type: ANIME) {
      streamingEpisodes {
        title
        thumbnail
        url
      }
    }
  }
`;
fetch('https://graphql.anilist.co', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query })
}).then(r => r.json()).then(j => console.log(JSON.stringify(j, null, 2)));
