import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../features/task/taskSlice';

const FilterTask = () => {
  const filter = useSelector((state) => state.task.filters);
  const dispatch = useDispatch();

  const getButtonClass = (type) => {
    const isActive = filter === type;
    return `px-4 py-2 rounded-md border transition-colors duration-200 ${
      isActive
        ? 'bg-blue-600 text-white border-blue-600'
        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
    }`;
  };

  return (
    <div className="flex gap-3 mt-4">
      <button onClick={() => dispatch(setFilter('all'))} className={getButtonClass('all')}>
        All
      </button>
      <button onClick={() => dispatch(setFilter('completed'))} className={getButtonClass('completed')}>
        Completed
      </button>
      <button onClick={() => dispatch(setFilter('incomplete'))} className={getButtonClass('incomplete')}>
        Incomplete
      </button>
    </div>
  );
};

export default FilterTask;
