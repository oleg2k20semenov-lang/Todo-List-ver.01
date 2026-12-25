
import { useState, useEffect } from 'react';

import TodoForm from './components/TodoForm.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';

import './App.css';

function App() {
    // Загрузка задач из localStorage
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('todos');

        return saved ? JSON.parse(saved) : [];
    });

    // Выбранный фильтр
    const [filter, setFilter] = useState('all');

    // Сохранение задач при изменении массива
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    // Добавление задачи
    const addTodo = (text) => {
        const newTodo = {
            id: Date.now(),
            text: text,
            completed: false
        };

        setTodos(prevTodos => [...prevTodos, newTodo]);
    };

    // Изменение статуса задачи
    const toggleTodo = (id) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };

    // Удаление задачи
    const deleteTodo = (id) => {
        setTodos(prevTodos =>
            prevTodos.filter(todo => todo.id !== id)
        );
    };

    // Фильтрация задач
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') {
            return !todo.completed;
        }

        if (filter === 'completed') {
            return todo.completed;
        }

        return true;
    });

    return (
        <main className="app">
            <h1>Мой ToDo-лист</h1>

            <TodoForm onAdd={addTodo} />

            <TodoFilters
                filter={filter}
                onFilterChange={setFilter}
            />

            <TodoList
                todos={filteredTodos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
            />

            <p className="task-counter">
                Всего задач: {todos.length}
            </p>
        </main>
    );
}

export default App;
