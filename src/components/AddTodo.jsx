import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo, removeTodo } from '../feature/todo/todo.slice';

function AddTodo() {

    const [input, setInput] = useState('');
    const dispatch = useDispatch();

    const addTodoHandler = (e) => {
        e.preventDefault();
        dispatch(addTodo(input));
        setInput('');
    }
  return (
    <div className="mb-4">
        <form onSubmit={addTodoHandler} className="flex gap-2">
            <input 
                type="text" 
                value={input} 
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
            <button 
                type='submit'
                className="bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors duration-200"
            >
                Add TODO
            </button>
        </form>
    </div>
  )
}

export default AddTodo