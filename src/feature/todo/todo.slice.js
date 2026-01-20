import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{ id: 1, text: ""}]
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        }
    }
})

export const { addTodo, removeTodo } = todoSlice.actions
export default todoSlice.reducer


/*

import { createSlice, nanoid, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
    todos: [{ id: 1, text: "Hello world"}],
    loading: false,
    error: null
}

// Async thunk to fetch todos from API
export const fetchTodos = createAsyncThunk(
    'todo/fetchTodos',
    async () => {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
        const data = await response.json()
        return data.map(todo => ({ id: todo.id, text: todo.title, completed: todo.completed }))
    }
)

// Async thunk to add todo via API
export const addTodoAsync = createAsyncThunk(
    'todo/addTodoAsync',
    async (text) => {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: text,
                completed: false,
                userId: 1
            })
        })
        const data = await response.json()
        return { id: data.id, text: data.title, completed: data.completed }
    }
)

// Async thunk to delete todo via API
export const removeTodoAsync = createAsyncThunk(
    'todo/removeTodoAsync',
    async (id) => {
        await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: 'DELETE'
        })
        return id
    }
)

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload,
                completed: false
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        toggleTodo: (state, action) => {
            const todo = state.todos.find((todo) => todo.id === action.payload)
            if (todo) {
                todo.completed = !todo.completed
            }
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Todos
            .addCase(fetchTodos.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.loading = false
                state.todos = action.payload
            })
            .addCase(fetchTodos.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            // Add Todo Async
            .addCase(addTodoAsync.pending, (state) => {
                state.loading = true
            })
            .addCase(addTodoAsync.fulfilled, (state, action) => {
                state.loading = false
                state.todos.push(action.payload)
            })
            .addCase(addTodoAsync.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            // Remove Todo Async
            .addCase(removeTodoAsync.pending, (state) => {
                state.loading = true
            })
            .addCase(removeTodoAsync.fulfilled, (state, action) => {
                state.loading = false
                state.todos = state.todos.filter((todo) => todo.id !== action.payload)
            })
            .addCase(removeTodoAsync.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export const { addTodo, removeTodo, toggleTodo } = todoSlice.actions
export default todoSlice.reducer

*/