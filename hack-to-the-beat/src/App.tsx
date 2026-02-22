import ListGroup from "./components/ListGroup.tsx";
import SongDetails from "./components/SongDetails.tsx";

function App() {
  let items = ["Song 1", "Song 2", "Song 3", "Song 4", "Song 5"];

  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  return (
    <div>
      <ListGroup
        items={items}
        heading="Artist"
        onSelectItem={handleSelectItem}
      />
      <SongDetails
        song={{
          title: "Shoka",
          length: "3:48",
          tempo: "188 BPM",
          key: "F",
          release_date: "2024-10-13",
        }}
      />
    </div>
  );
}

export default App;
