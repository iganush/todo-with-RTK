// src/components/AddTask.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addtask } from '../features/task/taskSlice';

const AddTask = () => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') return;
    dispatch(addtask(text.trim()));
    setText('');
  };

  return (
    <div >
    <form onSubmit={handleSubmit} className="flex gap-2 mt-4">
      <input
        placeholder="Add a task"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border px-3 py-2 rounded w-100 bg-amber-50"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Add
      </button>
    </form>
    </div>
  );
};

export default AddTask;
