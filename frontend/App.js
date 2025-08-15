// frontend/src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/tasks');
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title) return;
    const res = await axios.post('http://localhost:5000/tasks', { title });
    setTasks([...tasks, res.data]);
    setTitle('');
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>To-Do App</h1>
      <input 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="Enter a task"
      />
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map(task => <li key={task._id}>{task.title}</li>)}
      </ul>
    </div>
  );
}

export default App;
