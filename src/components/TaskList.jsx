// src/components/TaskList.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import TaskItem from './TaskItem';

const TaskList = () => {
  const items = useSelector((state) => state.task.items);
  const filter = useSelector((state) => state.task.filters);

  const filteredItems = items.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'incomplete') return !task.completed;
    return true;
  });

  return (
    <ul className="mt-4 bg-[D6D85D] p-4 rounded-2xl">
      {filteredItems.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
};

export default TaskList;
