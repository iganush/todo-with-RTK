// src/App.jsx
import './App.css';
import AddTask from './components/AddTask';
import FilterTask from './components/FilterTask';
import TaskList from './components/TaskList';

function App() {
  return (
    <div className="max-w-xl bg-amber-300 w-full mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
      <AddTask />
      <FilterTask />
      <TaskList />
    </div>
  );
}

export default App;
