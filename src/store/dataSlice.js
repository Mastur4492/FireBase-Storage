`// src/store/dataSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { database } from '../services/firebase';
import { ref, child, get, set, push, update, remove } from 'firebase/database';

// Async Thunks
export const fetchData = createAsyncThunk('data/fetchData', async () => {
  const dbRef = ref(database);
  const snapshot = await get(child(dbRef, 'items/'));
  return snapshot.exists() ? snapshot.val() : [];
});

export const addData = createAsyncThunk('data/addData', async (newItem) => {
  const dbRef = ref(database, 'items/');
  const newItemRef = push(dbRef);
  await set(newItemRef, newItem);
  return { [newItemRef.key]: newItem };
});

export const updateData = createAsyncThunk('data/updateData', async ({ id, updatedItem }) => {
  const dbRef = ref(database, `items/${id}`);
  await update(dbRef, updatedItem);
  return { id, updatedItem };
});

export const deleteData = createAsyncThunk('data/deleteData', async (id) => {
  const dbRef = ref(database, `items/${id}`);
  await remove(dbRef);
  return id;
});

// Slice
const dataSlice = createSlice({
  name: 'data',
  initialState: { items: {}, status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
      })
      .addCase(addData.fulfilled, (state, action) => {
        state.items = { ...state.items, ...action.payload };
      })
      .addCase(updateData.fulfilled, (state, action) => {
        const { id, updatedItem } = action.payload;
        if (state.items[id]) {
          state.items[id] = { ...state.items[id], ...updatedItem };
        }
      })
      .addCase(deleteData.fulfilled, (state, action) => {
        delete state.items[action.payload];
      });
  }
});

export default dataSlice.reducer;
