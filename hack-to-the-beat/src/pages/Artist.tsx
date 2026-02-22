import React, { useState, useEffect } from "react";
import ListGroup from "../components/ListGroup";
import { getTopTracksByArtistName } from "../services/api";
import SongDetail from "../components/SongDetails.tsx";
import { useParams } from "react-router-dom";

function Artist() {
  const { artist } = useParams<{ artist: string }>();
  const decodedArtist = artist ? decodeURIComponent(artist) : "";
  const [songTitles, setSongTitles] = useState<string[]>([]);

  return (
    <>
      <h1>{artist}</h1>
      <ListGroup
        items={songTitles}
        heading={decodedArtist || "Top Tracks"}
        onSelectItem={(item) => {
          setSelected(item);
          console.log(item);
        }}
      />
    </>
  );
}

export default Artist;
