
import React, { useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { Todo, FilterType } from './types';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoFilter from './components/TodoFilter';
import Footer from './components/Footer';

function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [filter, setFilter] = useState<FilterType>('all');
  const [theme, toggleTheme] = useTheme();

  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = { id: crypto.randomUUID(), text, done: false };
    setTodos(prevTodos => [...prevTodos, newTodo]);
  }, [setTodos]);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }, [setTodos]);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, [setTodos]);
  
  const clearCompleted = useCallback(() => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.done));
  }, [setTodos]);

  const filteredTodos = useMemo(() => {
    const showAll = filter === 'all';
    const showActive = filter === 'active';
    const showCompleted = filter === 'completed';

    if (showAll) return todos;
    if (showActive) return todos.filter(todo => !todo.done);
    if (showCompleted) return todos.filter(todo => todo.done);

    return todos;
  }, [todos, filter]);

  const activeTodoCount = useMemo(() => todos.filter(todo => !todo.done).length, [todos]);

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200 flex flex-col items-center p-4 sm:p-6">
      <div className="w-full max-w-xl mx-auto">
        <Header theme={theme} toggleTheme={toggleTheme} />
        <main className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl mt-8 transition-colors duration-300">
          <TodoInput onAddTodo={addTodo} />
          <TodoList todos={filteredTodos} onToggleTodo={toggleTodo} onDeleteTodo={deleteTodo} />
          {todos.length > 0 && (
             <TodoFilter
                filter={filter}
                onFilterChange={setFilter}
                activeTodoCount={activeTodoCount}
                hasCompletedTodos={todos.some(t => t.done)}
                onClearCompleted={clearCompleted}
            />
          )}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
