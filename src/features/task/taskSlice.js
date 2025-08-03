// src/features/task/taskSlice.js
import { createSlice, nanoid } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: 'task',
  initialState: {
    items: [],
    filters: 'all',
  },
  reducers: {
    addtask: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (text) => {
        return {
          payload: {
            id: nanoid(),
            text,
            completed: false,
          },
        };
      },
    },

    toggletask: (state, action) => {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },

    deletetask: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },

    setFilter: (state, action) => {
      state.filters = action.payload;
    },
  },
});

export const { addtask, toggletask, deletetask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;
