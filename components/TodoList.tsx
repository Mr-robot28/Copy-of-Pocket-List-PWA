
import React from 'react';
import { Todo } from '../types';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggleTodo, onDeleteTodo }) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12 px-4 text-gray-500 dark:text-gray-400">
        <p className="font-medium">Your list is empty.</p>
        <p className="text-sm mt-1">Add a new task above to get started!</p>
      </div>
    );
  }
  
  return (
    <ul className="divide-y divide-gray-200 dark:divide-gray-700 transition-colors duration-300">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
};

export default TodoList;
