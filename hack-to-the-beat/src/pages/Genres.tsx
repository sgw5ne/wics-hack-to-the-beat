import { useState, type SyntheticEvent } from "react";

function Genres() {
  // let genres = ["jpop", "rock", "hip-hop", "electronic", "classical"];

  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault();
    alert(searchQuery);
  };

  return (
    <>
      <div>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search for a genre..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
        <button type="submit" className="search-button">
          Search
        </button>
      </div>
    </>
  );
}

export default Genres;
