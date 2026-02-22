import { useParams, useNavigate } from "react-router-dom";
import { getArtistsByGenre } from "../services/api.ts";
import { useState, useEffect } from "react";

type SpotifyArtist = {
  id: string;
  name: string;
  images?: Array<{ url: string }>;
};

function GenreArtists() {
  const navigate = useNavigate();
  const { genre } = useParams<{ genre: string }>();
  const decodedGenre = genre ? decodeURIComponent(genre) : "";

  const [artists, setArtists] = useState<SpotifyArtist[]>([]);

  useEffect(() => {
    async function loadArtists() {
      if (!decodedGenre) return;

      try {
        const results = await getArtistsByGenre(decodedGenre);

        setArtists(results);
      } catch (err) {
        console.error("Error fetching artists by genre:", err);
      }
    }
    loadArtists();
  }, [decodedGenre]);

  return (
    <div>
      <h1>{decodedGenre}</h1>
      {/* Render your artist list here */}
      <div className="artist-grid">
        {artists.map((artist) => (
          <button
            key={artist.id}
            className="genre-bubble"
            onClick={() =>
              navigate(`/artists/${encodeURIComponent(artist.name)}`)
            }
          >
            {artist.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default GenreArtists;
