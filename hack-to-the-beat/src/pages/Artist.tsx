import React, { useState } from "react";
import ListGroup from "../components/ListGroup";
import { getTopTracksByArtistName } from "../services/api";
import SongDetail from "../components/SongDetail";

function Artist() {
  const [artistName, setArtistName] = useState("");
  const [songs, setSongs] = useState<Array<{ name: string }>>([]);
  const [selected, setSelected] = useState<string | null>(null);

  const songTitles = songs.map((song) => song.name);

  function handleSelectedItem(item: string) {
    setSelected(item);
    console.log(item);
    const matchedTrack = songs.find((song) => song.name === item) ?? null;
    setSelectedSong(matchedTrack ? mapTrackToSong(matchedTrack) : null);
  }

  async function handleSearch(e?: React.FormEvent) {
    e?.preventDefault();
    if (!artistName.trim()) {
      setSongs([]);
      return;
    }

    try {
      const tracks = await getTopTracksByArtistName(artistName);
      setSongs(tracks);
    } catch (err) {
      console.error("Failed to fetch tracks:", err);
      setSongs([]);
    }
  }

  return (
    <>
      <h1>Artist Top Tracks</h1>
      <form onSubmit={handleSearch} style={{ marginBottom: 12 }}>
        <input
          placeholder="Enter artist name"
          value={artistName}
          onChange={(e) => setArtistName(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <ListGroup
        items={songTitles}
        heading={artistName || "Top Tracks"}
        onSelectItem={(item) => {
          setSelected(item);
          console.log(item);
        }}
      />
    </>
  );
}

export default Artist;
