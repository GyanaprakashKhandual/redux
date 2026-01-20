// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../feature/todo/todo.slice';  // This is correct - default import

export const store = configureStore({
  reducer: {
    todo: todoReducer  // This should work now
  }
})