import { PenLine } from 'lucide-react';
import { useEffect, useState, useRef, useCallback } from 'react';
import Sortable from 'sortablejs';
import EditMenuOptions from '../popups/DigitalBuilder/EditMenuOptions';
import { CustomIconButton } from '../ui';

const NewMenuItems = ({ data }) => {
  const dummy = [
    { id: 1, title: 'Thursday', children: [] },
    {
      id: 2,
      title: 'World',
      children: [
        { id: 3, title: 'media', children: [] },
        { id: 4, title: 'culture', children: [] },
      ],
    },
    { id: 5, title: 'Local', children: [] },
  ];
  const [items, setItems] = useState(dummy);

  const sortableInstances = useRef(new Map());

  //   const updateNestedArray = (array, oldIndex, newIndex) => {
  //     const result = [...array];
  //     const [removed] = result.splice(oldIndex, 1);
  //     result.splice(newIndex, 0, removed);
  //     return result;
  //   };

  const findItemById = (items, id) => {
    for (const item of items) {
      if (item.id === id) return item;
      if (item.children?.length) {
        const found = findItemById(item.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const removeItemById = (items, id) => {
    return items.reduce((acc, item) => {
      if (item.id === id) return acc;

      const newItem = { ...item };
      if (item.children?.length) {
        newItem.children = removeItemById(item.children, id);
      }
      acc.push(newItem);
      return acc;
    }, []);
  };

  const addItemToParent = (items, parentId, newItem, index) => {
    return items.map((item) => {
      if (item.id === parentId) {
        const newChildren = [...(item.children || [])];
        newChildren.splice(index, 0, newItem);
        return { ...item, children: newChildren };
      }
      if (item.children?.length) {
        return {
          ...item,
          children: addItemToParent(item.children, parentId, newItem, index),
        };
      }
      return item;
    });
  };

  const handleDragEnd = useCallback(
    (evt) => {
      const fromParentId = parseInt(evt.from.dataset.parentId);
      const toParentId = parseInt(evt.to.dataset.parentId);
      const oldIndex = evt.oldIndex;
      const newIndex = evt.newIndex;

      let newItems = [...items];
      let movedItem;

      if (fromParentId) {
        const parentItem = findItemById(newItems, fromParentId);
        movedItem = parentItem.children[oldIndex];
        newItems = removeItemById(newItems, movedItem.id);
      } else {
        movedItem = newItems[oldIndex];
        newItems = removeItemById(newItems, movedItem.id);
      }

      if (toParentId) {
        newItems = addItemToParent(newItems, toParentId, movedItem, newIndex);
      } else {
        newItems.splice(newIndex, 0, movedItem);
      }

      setItems(newItems);
    },
    [items]
  );

  const initializeSortableList = useCallback(
    (element, id) => {
      if (!element) return;

      // Destroy existing instance if it exists
      if (sortableInstances.current.has(id)) {
        sortableInstances.current.get(id).destroy();
      }

      const sortable = new Sortable(element, {
        group: 'nested',
        animation: 150,
        fallbackOnBody: true,
        swapThreshold: 0.65,
        handle: '.handle',
        onEnd: handleDragEnd,
      });

      sortableInstances.current.set(id, sortable);
    },
    [handleDragEnd]
  );

  const cleanup = useCallback(() => {
    sortableInstances.current.forEach((instance) => {
      if (instance && instance.destroy) {
        instance.destroy();
      }
    });
    sortableInstances.current.clear();
  }, []);

  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  const SortableList = useCallback(
    ({ items, parentId = null }) => {
      const listRef = useRef(null);

      useEffect(() => {
        if (listRef.current) {
          initializeSortableList(listRef.current, parentId || 'root');
        }
      }, [parentId]);

      const [editMenuItem, setEditMenuItem] = useState(false);

      return (
        <>
          <ul
            ref={listRef}
            className={parentId ? 'nested-list' : 'list-none'}
            data-parent-id={parentId}
          >
            {items.map((item) => (
              <li key={item.id} className="menu-item">
                <div className="draggable-menu-item">
                  <span className="handle">☰</span>
                  <span className="ml-2">{item.title}</span>
                  <CustomIconButton
                    color="secondary"
                    className="edit-menu-item"
                    onClick={() => setEditMenuItem(true)}
                  >
                    <PenLine />
                  </CustomIconButton>
                </div>
                <div
                  className={`nested-container ${
                    !item.children?.length ? 'empty-container' : ''
                  }`}
                >
                  <SortableList
                    items={item.children || []}
                    parentId={item.id}
                  />
                  {!item.children?.length && (
                    <div className="drop-zone">Drop items here to nest</div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <EditMenuOptions
            open={editMenuItem}
            handleClose={() => setEditMenuItem(false)}
          />
        </>
      );
    },
    [initializeSortableList]
  );

  return (
    <div className="sortable-container">
      <SortableList items={items} />
    </div>
  );
};

export default NewMenuItems;
