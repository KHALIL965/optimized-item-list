import React from "react";
import ItemList from "./ItemsList";

const sampleItems = Array.from({ length: 1000 }, (_, i) => ({
  id: i + 1,
  name: `Item ${i + 1}`,
}));

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Optimized Virtualized Item List</h2>
      <ItemList items={sampleItems} />
    </div>
  );
};

export default App;