// src/components/DataManager.js
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchData, addData, updateData, deleteData } from '../store/dataSlice';

function DataManager() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.data.items);

  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);

  const handleAdd = () => {
    const newItem = { name: 'New Item', value: Math.random() * 100 };
    dispatch(addData(newItem));
  };

  const handleUpdate = (id) => {
    const updatedItem = { value: Math.random() * 100 };
    dispatch(updateData({ id, updatedItem }));
  };

  const handleDelete = (id) => {
    dispatch(deleteData(id));
  };

  return (
    <div>
      <h2>Data Manager</h2>
      <button onClick={handleAdd}>Add Random Item</button>
      <ul>
        {Object.entries(items).map(([id, item]) => (
          <li key={id}>
            {item.name}: {item.value.toFixed(2)}
            <button onClick={() => handleUpdate(id)}>Update</button>
            <button onClick={() => handleDelete(id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DataManager;
