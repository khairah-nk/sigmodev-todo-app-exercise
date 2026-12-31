import { useState } from "react";

const groceryList = ["Milk", "Bread", "Eggs"];

const GroceryList = () => {
  const [items, setItems] = useState(groceryList);

  const markBought = (index: number) => {
    setItems(
      items.map((item, i) => {
        if (i === index) {
          return "✓ " + item; // the clicked item
        }
        return item; // the others stay the same
      })
    );
  };

  const resetList = () => {
    setItems(groceryList);
  };

  return (
    <div className="p-3">
      <h1>Shopping List</h1>

      <ul>
        {items.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
            <button
              className="btn btn-dark btn-sm ms-3"
              onClick={() => markBought(index)}
            >
              Bought
            </button>
          </li>
        ))}
      </ul>

      <button className="btn btn-dark" onClick={resetList}>
        Reset
      </button>
    </div>
  );
};

export default GroceryList;