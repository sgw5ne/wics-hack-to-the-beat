import React, { useState, useEffect } from "react";
import ListGroup from "../components/ListGroup";
import { getTopTracksByArtistName } from "../services/api";
import SongDetail from "../components/SongDetails.tsx";

function Artist() {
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
