import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, editTodo, removeTodo } from './redux/todoSlice';

const App = () => {
  const items = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [val, setVal] = useState('');
  const [editId, setEditId] = useState(null);

  function handleAdd() {
    if (val.trim() === '') {
      alert('Field is required');
      return;
    }
    if (editId) {
      dispatch(editTodo({ id: editId, name: val }));
      setEditId(null);
    } else {
      dispatch(addTodo({ id: Date.now(), name: val }));
    }
    setVal('');
  }

  function handleEdit(todo) {
    setVal(todo.name);
    setEditId(todo.id);
  }

  return (
    <div>
      <h2>Todo List</h2>
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Add a task..."
      />
      <button onClick={handleAdd}>{editId ? 'Update Task' : 'Add Task'}</button>

      <ul>
        {items.map((todo) => (
          <li key={todo.id}>
            {todo.name}
            <button onClick={() => handleEdit(todo)}>Edit</button>
            <button onClick={() => dispatch(removeTodo(todo.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
