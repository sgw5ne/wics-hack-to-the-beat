const CLIENT_ID = '11103a82b56e4ef0a5befeeaa176528e'; 
const CLIENT_SECRET = 'a2859f01084d4dd4b59f2214cc7c434d';

export interface SpotifyTokenResponse {
  access_token: string;
  token_type: "Bearer" | string;
  expires_in: number;
}

export interface SpotifyImage {
  url: string;
  width: number | null;
  height: number | null;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  genres: string[];
  popularity: number;
  images: SpotifyImage[];
}

export interface SpotifyAlbum {
  id: string;
  name: string;
  release_date: string;
  images: SpotifyImage[];
}

export interface SpotifyTrack {
  id: string;
  name: string;
  duration_ms: number;
  popularity: number;
  artists: SpotifyArtist[];
  album: SpotifyAlbum;
}

interface SpotifyArtistSearchResponse {
  artists?: {
    items?: SpotifyArtist[];
  };
}

interface SpotifyTopTracksResponse {
  tracks?: SpotifyTrack[];
}

interface SpotifyErrorResponse {
  error?: unknown;
}

let cachedToken: string | null = null;
let tokenExpiresAt = 0; // ms timestamp

export async function getSpotifyToken(): Promise<SpotifyTokenResponse> {
  if (!CLIENT_ID || !CLIENT_SECRET) {
    throw new Error("Missing Spotify CLIENT_ID or CLIENT_SECRET");
  }

  // Reuse token if still valid (10s safety buffer)
  const now = Date.now();
  if (cachedToken && now < tokenExpiresAt - 10_000) {
    return {
      access_token: cachedToken,
      token_type: "Bearer",
      expires_in: Math.max(0, Math.floor((tokenExpiresAt - now) / 1000)),
    };
  }

  const basicAuth = btoa(`${CLIENT_ID}:${CLIENT_SECRET}`);
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${basicAuth}`,
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
    }),
  });

  const data = (await response.json()) as SpotifyTokenResponse | SpotifyErrorResponse;

  if (!response.ok) {
    throw new Error(`Token request failed: ${JSON.stringify(data)}`);
  }

  const tokenData = data as SpotifyTokenResponse;

  cachedToken = tokenData.access_token;
  tokenExpiresAt = Date.now() + (tokenData.expires_in ?? 3600) * 1000;

  return tokenData;
}

export async function getTracksByArtistNameSearch(
  artistName: string,
  limit = 10
): Promise<SpotifyTrack[]> {
  const tokenData = await getSpotifyToken();

  const safeLimit = Math.min(Math.max(Math.floor(limit), 1), 10); // current /search cap in your app behavior
  const q = `artist:${artistName.trim()}`;

  const params = new URLSearchParams({
    q,
    type: "track",
    limit: String(safeLimit),
  });

  const response = await fetch(`https://api.spotify.com/v1/search?${params}`, {
    headers: {
      Authorization: `Bearer ${tokenData.access_token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Track search error: ${JSON.stringify(data)}`);
  }

  return data.tracks?.items ?? [];
}

export async function getArtistIdByName(
  accessToken: string,
  artistName: string
): Promise<string | null> {
  if (!accessToken) {
    throw new Error("accessToken is required");
  }

  if (!artistName.trim()) {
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

  const data = (await response.json()) as SpotifyArtistSearchResponse | SpotifyErrorResponse;

  if (!response.ok) {
    throw new Error(`Search error: ${JSON.stringify(data)}`);
  }

  const artist = (data as SpotifyArtistSearchResponse).artists?.items?.[0];
  return artist?.id ?? null;
}

export async function getArtistTopTracks(
  accessToken: string,
  artistId: string,
  market = "US"
): Promise<SpotifyTrack[]> {
  if (!accessToken) {
    throw new Error("accessToken is required");
  }

  if (!artistId) {
    throw new Error("artistId is required");
  }

  const response = await fetch(
    `https://api.spotify.com/v1/artists/${artistId}/top-tracks?market=${encodeURIComponent(
      market
    )}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  const data = (await response.json()) as SpotifyTopTracksResponse | SpotifyErrorResponse;

  if (!response.ok) {
    throw new Error(`Top tracks error: ${JSON.stringify(data)}`);
  }

  return (data as SpotifyTopTracksResponse).tracks ?? [];
}

/** Convenience helper: artist name -> top tracks */
export async function getTopTracksByArtistName(
  artistName: string,
  market = "US"
): Promise<SpotifyTrack[]> {
  const tokenData = await getSpotifyToken();
  const artistId = await getArtistIdByName(tokenData.access_token, artistName);

  if (!artistId) return [];

  return getArtistTopTracks(tokenData.access_token, artistId, market);
}

export async function getArtistsByGenre(
  genre: string,
  limit = 10,
  offset = 0
): Promise<SpotifyArtist[]> {
  const tokenData = await getSpotifyToken();

  const safeLimit = Math.min(Math.max(Math.floor(limit), 1), 10); // /search max 10 now
  const safeOffset = Math.max(Math.floor(offset), 0);
  const q = `genre:${genre.trim().toLowerCase()}`;

  const params = new URLSearchParams({
    q,
    type: "artist",
    limit: String(safeLimit),
    offset: String(safeOffset),
  });

  const response = await fetch(`https://api.spotify.com/v1/search?${params}`, {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });

  const data = await response.json();
  if (!response.ok) throw new Error(JSON.stringify(data));

  return data.artists?.items ?? [];
}