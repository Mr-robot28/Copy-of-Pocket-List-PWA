
import React from 'react';
import { FilterType } from '../types';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeTodoCount: number;
  hasCompletedTodos: boolean;
  onClearCompleted: () => void;
}

const FilterButton: React.FC<{
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`font-bold ${
      active
        ? 'text-indigo-600 dark:text-indigo-400'
        : 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
    } transition-colors duration-200`}
  >
    {children}
  </button>
);

const TodoFilter: React.FC<TodoFilterProps> = ({
  filter,
  onFilterChange,
  activeTodoCount,
  hasCompletedTodos,
  onClearCompleted,
}) => {
  return (
    <div className="flex justify-between items-center text-sm text-gray-400 p-4 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <span>{activeTodoCount} {activeTodoCount === 1 ? 'item' : 'items'} left</span>
      <div className="hidden sm:flex gap-4">
        <FilterButton active={filter === 'all'} onClick={() => onFilterChange('all')}>
          All
        </FilterButton>
        <FilterButton active={filter === 'active'} onClick={() => onFilterChange('active')}>
          Active
        </FilterButton>
        <FilterButton active={filter === 'completed'} onClick={() => onFilterChange('completed')}>
          Completed
        </FilterButton>
      </div>
      <button
        onClick={onClearCompleted}
        className={`text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-all duration-200 ${!hasCompletedTodos && 'opacity-0 cursor-default'}`}
        disabled={!hasCompletedTodos}
        aria-disabled={!hasCompletedTodos}
      >
        Clear Completed
      </button>
    </div>
  );
};

export default TodoFilter;
