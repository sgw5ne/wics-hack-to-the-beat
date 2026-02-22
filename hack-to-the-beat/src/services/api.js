const CLIENT_ID = '11103a82b56e4ef0a5befeeaa176528e'; 
const CLIENT_SECRET = 'a2859f01084d4dd4b59f2214cc7c434d';

async function getSpotifyToken() {
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "Authorization":
        "Basic " + Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64"),
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Token request failed: ${JSON.stringify(data)}`);
  }

  return data; // { access_token, token_type, expires_in }
}

(async () => {
  try {
    const tokenData = await getSpotifyToken();
    console.log("Access token:", tokenData.access_token);
    console.log("Expires in:", tokenData.expires_in);
  } catch (err) {
    console.error(err);
  }
})();

async function getArtistIdByName(accessToken, artistName) {
  const url =
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(artistName)}` +
    `&type=artist&limit=1`;

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(`Search error: ${JSON.stringify(data)}`);
  }

  const artist = data.artists?.items?.[0];
  if (!artist) return null;

  return artist.id; // Spotify artist ID
}

async function getArtistTopTracks(accessToken, artistId, market = "US") {
  const response = await fetch(
    `https://api.spotify.com/v1/artists/${artistId}/top-tracks?market=${market}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  const data = await response.json();
  if (!response.ok) throw new Error(`Top tracks error: ${JSON.stringify(data)}`);
  return data.tracks; // array of track objects
}

