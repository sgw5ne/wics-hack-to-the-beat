import ListGroup from "./components/ListGroup.tsx";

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
    </div>
  );
}

export default App;
