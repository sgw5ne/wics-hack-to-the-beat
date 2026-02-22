type Song = {
  title: string;
  length: string;
  tempo: string;
  key: string;
  release_date: string;
  genre: string | string[];
  url: string;
};

interface SongDetailProps {
  song: Song | null;
}

function SongDetail({ song }: SongDetailProps) {
  if (!song) {
    return <div className="song-details">Select an item to view details.</div>;
  }

  return (
    <>
      <div className="song-cover-art">
        <img src={song.url} alt="Cover Art" />
      </div>
      <div className="song-details">
        <h3>{song.title}</h3>
        <p>Length: {song.length}</p>
        <p>Tempo: {song.tempo}</p>
        <p>Key: {song.key}</p>
        <p>Release Date: {song.release_date}</p>
        <p>Genre(s): {song.genre}</p>
      </div>
    </>
  );
  // TODO: get length of song, cover art, maybe include artist follow button, tempo, key, other stats
}

export default SongDetail;
