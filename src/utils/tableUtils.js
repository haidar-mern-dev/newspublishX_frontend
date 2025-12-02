export const toggleItem = (e, item, selectedItems, setSelectedItems, allIds = []) => {
  
  e.stopPropagation();
  if (item === "toggleAll") {
    e.target.checked ? setSelectedItems(allIds) : setSelectedItems([]); 
    return
  } else {
    if (selectedItems.includes(item)) {
      setSelectedItems(
        selectedItems.filter((selectedItem) => selectedItem !== item)
      );
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  }

};