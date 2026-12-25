
import TodoItem from './TodoItem.jsx';

function TodoList({ todos, onToggle, onDelete }) {
    return (
        <div className="todo-list">
            {todos.length === 0 ? (
                <p className="empty-message">
                    Задач пока нет
                </p>
            ) : (
                <ul className="todo-items">
                    {todos.map(todo => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onToggle={onToggle}
                            onDelete={onDelete}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default TodoList;
