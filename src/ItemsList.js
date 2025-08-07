import React, { useState, useCallback } from "react";
import { FixedSizeList as VirtualizedList } from "react-window";
import PropTypes from "prop-types";

//Memoized List Item
const ListItem = React.memo(({ data, index, style }) => {
  const { items, selectedItem, onSelect } = data;
  const item = items[index];
  const isSelected = selectedItem?.id === item.id;

  const itemStyle = {
    ...style,
    fontWeight: isSelected ? "bold" : "normal",
    cursor: "pointer",
    padding: "10px",
    borderBottom: "1px solid #ccc",
    backgroundColor: isSelected ? "#f0f8ff" : "#fffff",
  };

  return (
    <div style={itemStyle} onClick={() => onSelect(item)}>
      {item.name}
    </div>
  );
});

ListItem.displayName = "ListItem";

ListItem.propTypes = {
  data: PropTypes.shape({
    items: PropTypes.array.isRequired,
    selectedItem: PropTypes.object,
    onSelect: PropTypes.func.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  style: PropTypes.object.isRequired,
};

//Main Component
const ItemList = ({ items, height = 400, width = 300, itemHeight = 50 }) => {
  const [selectedItem, setSelectedItem] = useState(null);

  //Stable handler to prevent re-renders
  const handleSelect = useCallback((item) => {
    setSelectedItem(item);
  }, []);

  //Shared data for virtualized list
  const itemData = {
    items,
    selectedItem,
    onSelect: handleSelect,
  };

  return (
    <VirtualizedList
      height={height}
      itemCount={items.length}
      itemSize={itemHeight}
      width={width}
      itemData={itemData}
    >
      {ListItem}
    </VirtualizedList>
  );
};

ItemList.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
    })
  ).isRequired,
  height: PropTypes.number,
  width: PropTypes.number,
  itemHeight: PropTypes.number,
};

export default ItemList;
