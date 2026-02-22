// src/services/api.js
// NOTE: Do NOT use this file directly in a frontend bundle if it contains CLIENT_SECRET.
// Put this on a backend/server in production.

const CLIENT_ID = '11103a82b56e4ef0a5befeeaa176528e'; 
const CLIENT_SECRET = 'a2859f01084d4dd4b59f2214cc7c434d';

// Optional in-memory token cache
let cachedToken = null;
let tokenExpiresAt = 0; // ms timestamp

export async function getSpotifyToken() {
  if (!CLIENT_ID || !CLIENT_SECRET) {
    throw new Error("Missing Spotify CLIENT_ID or CLIENT_SECRET");
  }

  // Reuse token if still valid (with small safety buffer)
  const now = Date.now();
  if (cachedToken && now < tokenExpiresAt - 10_000) {
    return {
      access_token: cachedToken,
      token_type: "Bearer",
      expires_in: Math.max(0, Math.floor((tokenExpiresAt - now) / 1000)),
    };
  }

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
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

  // Cache token
  cachedToken = data.access_token;
  tokenExpiresAt = Date.now() + (data.expires_in ?? 3600) * 1000;

  return data; // { access_token, token_type, expires_in }
}

export async function getArtistIdByName(accessToken, artistName) {
  if (!accessToken) {
    throw new Error("accessToken is required");
  }
  if (!artistName || !artistName.trim()) {
    throw new Error("artistName is required");
  }

  const url =
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(artistName)}` +
    `&type=artist&limit=1`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Search error: ${JSON.stringify(data)}`);
  }

  const artist = data.artists?.items?.[0];
  return artist?.id ?? null;
}

export async function getArtistTopTracks(accessToken, artistId, market = "US") {
  if (!accessToken) {
    throw new Error("accessToken is required");
  }
  if (!artistId) {
    throw new Error("artistId is required");
  }

  const response = await fetch(
    `https://api.spotify.com/v1/artists/${artistId}/top-tracks?market=${encodeURIComponent(market)}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Top tracks error: ${JSON.stringify(data)}`);
  }

  return data.tracks ?? [];
}

// Convenience helper: artist name -> top tracks (all in one call chain)
export async function getTopTracksByArtistName(artistName, market = "US") {
  const tokenData = await getSpotifyToken();
  const accessToken = tokenData.access_token;

  const artistId = await getArtistIdByName(accessToken, artistName);
  if (!artistId) {
    return [];
  }

  return await getArtistTopTracks(accessToken, artistId, market);
}