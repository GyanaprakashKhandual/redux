import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo } from '../feature/todo/todo.slice';


function Todo() {
    // CHANGE THIS LINE - access state.todo.todos instead of state.todos
    const todos = useSelector(state => state.todo.todos);
    const dispatch = useDispatch();


  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
        <div className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Todos</div>
        <ul className="space-y-2">
        {todos.map((todo) => (
            <li 
                key={todo.id}
                className="flex items-center justify-between bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
                <span className="text-gray-900 dark:text-gray-100 flex-1">{todo.text}</span>
                <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="ml-4 bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white p-2 rounded-lg transition-colors duration-200 flex items-center justify-center"
                    aria-label="Delete todo"
                >
                    <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-5 w-5" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                    >
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                </button>
            </li>
        ))}
        </ul>
    </div>
  )
}

export default Todo