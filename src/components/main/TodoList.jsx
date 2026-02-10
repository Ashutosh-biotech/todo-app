import { useState } from 'react';
import { MdDelete, MdEdit, MdStar, MdStarBorder } from 'react-icons/md';

const TodoList = ({ todos, onToggle, onDelete, onEdit, onToggleStar }) => {
    const [hoveredId, setHoveredId] = useState(null);
    
    const getPriorityBorder = (priority) => {
        switch(priority) {
            case 'high': return 'border-l-4 border-red-500';
            case 'medium': return 'border-l-4 border-yellow-500';
            case 'low': return 'border-l-4 border-green-500';
            default: return '';
        }
    };

    return (
        <div className="space-y-3">
            {todos.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No tasks found</p>
            ) : (
                todos.map(todo => (
                    <div
                        key={todo.id}
                        className={`flex items-center gap-3 p-3 bg-white rounded shadow ${getPriorityBorder(todo.priority)}`}
                        onMouseEnter={() => setHoveredId(todo.id)}
                        onMouseLeave={() => setHoveredId(null)}
                    >
                        <button
                            onClick={() => onToggleStar(todo.id)}
                            className="text-yellow-500 text-xl"
                        >
                            {todo.starred ? <MdStar /> : <MdStarBorder />}
                        </button>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => onToggle(todo.id)}
                            className="w-5 h-5"
                        />
                        <div className="flex-1">
                            <p className={`${todo.completed ? 'line-through text-gray-400' : ''}`}>
                                {todo.text}
                            </p>
                            <div className="flex gap-3 text-sm mt-1">
                                <span className="text-gray-600">Category: {todo.category}</span>
                            </div>
                        </div>
                        {hoveredId === todo.id && (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => onEdit(todo)}
                                    className="text-blue-500 border border-blue-500 hover:bg-blue-500 hover:text-white text-xl p-1 rounded transition-colors"
                                >
                                    <MdEdit />
                                </button>
                                <button
                                    onClick={() => onDelete(todo.id)}
                                    className="text-red-500 border border-red-500 hover:bg-red-500 hover:text-white text-xl p-1 rounded transition-colors"
                                >
                                    <MdDelete />
                                </button>
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
};

export default TodoList;
