import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ListGroup from "../components/ListGroup";
import { getTracksByArtistNameSearch } from "../services/api.ts";
import SongDetail from "../components/SongDetails";

type SpotifyTrack = {
  name: string;
  duration_ms?: number;
  album?: {
    release_date?: string;
    images?: Array<{ url: string }>;
  };
};

type Song = {
  title: string;
  length: string;
  tempo: string;
  key: string;
  release_date: string;
  url: string;
};

function msToMinSec(ms?: number): string {
  if (!ms) return "N/A";
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function mapTrackToSong(track: SpotifyTrack): Song {
  return {
    title: track.name,
    length: msToMinSec(track.duration_ms),
    tempo: "N/A", // not implemented now, spotify is hard enough
    key: "N/A", // not implemented yet, spotify is hard enough
    release_date: track.album?.release_date ?? "N/A",
    url: track.album?.images?.[0]?.url ?? "",
  };
}

function Artist() {
  const { artistName } = useParams<{ artistName: string }>();
  const decodedArtist = artistName ? decodeURIComponent(artistName) : "";

  const [songs, setSongs] = useState<SpotifyTrack[]>([]);
  const [songTitles, setSongTitles] = useState<string[]>([]);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);

  useEffect(() => {
    async function loadTracks() {
      if (!decodedArtist.trim()) {
        setSongs([]);
        setSongTitles([]);
        setSelectedSong(null);
        return;
      }

      try {
        const tracks = await getTracksByArtistNameSearch(decodedArtist);
        setSongs(tracks);
        setSongTitles(tracks.map((track: SpotifyTrack) => track.name));
        setSelectedSong(null);
      } catch (err) {
        console.error("Failed to fetch tracks:", err);
        setSongs([]);
        setSongTitles([]);
        setSelectedSong(null);
      }
    }

    loadTracks();
  }, [decodedArtist]);

  function handleSelectedItem(item: string) {
    const matchedTrack = songs.find((song) => song.name === item);
    setSelectedSong(matchedTrack ? mapTrackToSong(matchedTrack) : null);
    console.log(item);
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "16px",
          alignItems: "flex-start",
        }}
      >
        <div style={{ width: "320px" }}>
          <ListGroup
            items={songTitles}
            heading={decodedArtist || "Top Tracks"}
            onSelectItem={handleSelectedItem}
          />
        </div>

        <div style={{ flex: 1 }}>
          <SongDetail song={selectedSong} />
        </div>
      </div>
    </>
  );
}

export default Artist;
