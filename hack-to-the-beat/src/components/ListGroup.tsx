import { useState } from "react";
// import { MouseEvent } from "react";
// { items: [], heading: string }
interface ListGroupProps {
  items: string[];
  heading: string;
  // (item: string) => void
  onSelectItem: (item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: ListGroupProps) {
  // Hook -- allows to tap into built in features in React
  const [selectedIndex, setSelectedIndex] = useState(-1); // this component can have data that can change over time
  // const [songIsOpen, setSongIsOpen] = useState(false);

  return (
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem(item);
              // setSongIsOpen(true);
            }}
            onMouseOver={() => {
              // TODO: change color and cursor on hover (css)
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
