// src/components/TaskItem.jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { toggletask, deletetask } from '../features/task/taskSlice';

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <li className="flex justify-between items-center p-2 border rounded my-1">
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => dispatch(toggletask(task.id))}
          className="mr-2"
        />
        <span className={task.completed ? "line-through text-gray-500" : ""}>
          {task.text}
        </span>
      </div>
      <button
        onClick={() => dispatch(deletetask(task.id))}
        className="bg-red-500 text-white px-2 py-1 rounded"
      >
        Delete
      </button>
    </li>
  );
};

export default TaskItem;
