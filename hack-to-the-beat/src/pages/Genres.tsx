import { useState, type SyntheticEvent } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Genres.css";

function Genres() {
  let genres = ["j-pop", "rock", "hip-hop", "electronic", "classical"]; // genres list for testing
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault();
    alert(searchQuery);
  };

  return (
    <>
      <div>
        <h1>Genres</h1>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search for a specific genre"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
        <button type="submit" className="search-button">
          Search
        </button>
      </div>
      <div className="genre-grid">
        {genres.map((genre) => (
          <button
            key={genre}
            className="genre-bubble"
            onClick={() => navigate(`/genres/${encodeURIComponent(genre)}`)}
          >
            {genre}
          </button>
        ))}
      </div>
    </>
  );
}

export default Genres;
