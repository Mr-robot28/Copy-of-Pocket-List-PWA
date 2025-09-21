
import React from 'react';
import { Todo } from '../types';
import { TrashIcon } from './icons';

interface TodoItemProps {
  todo: Todo;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggleTodo, onDeleteTodo }) => {
  return (
    <li className="flex items-center p-4 group">
      <input
        id={`todo-${todo.id}`}
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggleTodo(todo.id)}
        className="h-6 w-6 rounded-full border-gray-300 dark:border-gray-600 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-white dark:focus:ring-offset-gray-800 bg-transparent shrink-0 cursor-pointer"
      />
      <label
        htmlFor={`todo-${todo.id}`}
        className={`ml-4 flex-grow text-lg break-words transition-colors duration-300 cursor-pointer ${
          todo.done 
            ? 'line-through text-gray-400 dark:text-gray-500' 
            : 'text-gray-800 dark:text-gray-200'
        }`}
      >
        {todo.text}
      </label>
      <button
        onClick={() => onDeleteTodo(todo.id)}
        aria-label={`Delete todo: ${todo.text}`}
        className="ml-4 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity focus:outline-none"
      >
        <TrashIcon className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
    </li>
  );
};

export default TodoItem;
