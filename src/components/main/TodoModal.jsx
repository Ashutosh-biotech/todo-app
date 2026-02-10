import { useState, useEffect } from 'react';

import InputTag from '../components/InputTag';

const TodoModal = ({ isOpen, onClose, onAdd, categories, editTodo, onUpdate }) => {
    const [text, setText] = useState('');
    const [category, setCategory] = useState('General');
    const [priority, setPriority] = useState('medium');

    useEffect(() => {
        if (editTodo) {
            setText(editTodo.text);
            setCategory(editTodo.category);
            setPriority(editTodo.priority);
        } else {
            setText('');
            setCategory('General');
            setPriority('medium');
        }
    }, [editTodo, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            if (editTodo) {
                onUpdate({ ...editTodo, text, category, priority });
            } else {
                onAdd({ text, category, priority });
            }
            setText('');
            setCategory('General');
            setPriority('medium');
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-[#0000005b] bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-96">
                <h2 className="text-xl font-bold mb-4">{editTodo ? 'Edit Task' : 'New Task'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputTag
                        label="Task"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        required
                    />
                    <div>
                        <label className="block mb-1">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full border p-2 rounded"
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block mb-1">Priority</label>
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="w-full border p-2 rounded"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="flex-1 bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                            {editTodo ? 'Update Task' : 'Add Task'}
                        </button>
                        <button type="button" onClick={onClose} className="flex-1 bg-gray-300 p-2 rounded hover:bg-gray-400">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TodoModal;
