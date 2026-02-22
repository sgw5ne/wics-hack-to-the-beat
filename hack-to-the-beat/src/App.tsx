import ListGroup from "./components/ListGroup.tsx";
import SongDetails from "./components/SongDetails.tsx";
import Home from "./pages/Home.tsx";

function App() {
  return (
    <>
      <Home />
    </>
  );
}

// this implementation is entirely for testing purposes atm

/* function App() {
  let items = [
    "Usseewa",
    "Show",
    "Take Me to the Beach (feat. Ado)",
    "Aishite Aishite Aishite",
    "Backlight",
  ];

  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  return (
    <div>
      <ListGroup
        items={items}
        heading="[Ado]"
        onSelectItem={handleSelectItem}
      />
      <SongDetails
        song={{
          title: "Shoka",
          length: "3:48",
          tempo: "188 BPM",
          key: "F",
          release_date: "2024-10-13",
          url: "https://i.scdn.co/image/ab67616d0000b273283a117f2bc39bc4122692c0",
        }}
      />
    </div>
  );
} */

export default App;
