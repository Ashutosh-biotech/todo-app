import { useState } from 'react';
import { MdAdd, MdDelete } from 'react-icons/md';

const Sidebar = ({ activeSection, setActiveSection, categories, onAddCategory, onDeleteCategory, todos }) => {
    const [hoveredCategory, setHoveredCategory] = useState(null);
    return (
        <div className="w-72 h-full p-4 overflow-auto">
            <div className="space-y-2">
                <button
                    onClick={() => setActiveSection('all')}
                    className={`w-full text-left p-2 rounded ${activeSection === 'all' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
                >
                    All Tasks
                </button>
                <button
                    onClick={() => setActiveSection('starred')}
                    className={`w-full text-left p-2 rounded ${activeSection === 'starred' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
                >
                    Starred
                </button>
                <button
                    onClick={() => setActiveSection('completed')}
                    className={`w-full text-left p-2 rounded ${activeSection === 'completed' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
                >
                    Completed
                </button>
                <button
                    onClick={() => setActiveSection('pending')}
                    className={`w-full text-left p-2 rounded ${activeSection === 'pending' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
                >
                    Pending
                </button>
                <hr className="my-4" />
                <div className="font-semibold mb-2">Priority</div>
                <button
                    onClick={() => setActiveSection('priority-high')}
                    className={`w-full text-left p-2 rounded ${activeSection === 'priority-high' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
                >
                    High
                </button>
                <button
                    onClick={() => setActiveSection('priority-medium')}
                    className={`w-full text-left p-2 rounded ${activeSection === 'priority-medium' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
                >
                    Medium
                </button>
                <button
                    onClick={() => setActiveSection('priority-low')}
                    className={`w-full text-left p-2 rounded ${activeSection === 'priority-low' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
                >
                    Low
                </button>
                <hr className="my-4" />
                <div className="font-semibold mb-2">Categories</div>
                {categories.map(cat => {
                    const categoryCount = todos.filter(todo => todo.category === cat).length;
                    return (
                        <div
                            key={cat}
                            className="relative"
                        >
                            <button
                                onClick={() => setActiveSection(`category-${cat}`)}
                                onMouseEnter={() => setHoveredCategory(cat)}
                                onMouseLeave={() => setHoveredCategory(null)}
                                className={`w-full text-left p-2 rounded flex justify-between items-center ${activeSection === `category-${cat}` ? 'bg-blue-500 text-white' : hoveredCategory === cat ? 'bg-gray-200' : 'hover:bg-gray-200'}`}
                            >
                                <span>{cat}</span>
                                <div className="flex items-center gap-2">
                                    {hoveredCategory !== cat && (
                                        <span className="text-sm">{categoryCount}</span>
                                    )}
                                    {hoveredCategory === cat && (
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onDeleteCategory(cat);
                                            }}
                                            className="text-red-500 border border-red-500 hover:bg-red-500 hover:text-white p-1 rounded transition-colors"
                                        >
                                            <MdDelete />
                                        </button>
                                    )}
                                </div>
                            </button>
                        </div>
                    );
                })}
                <button
                    onClick={onAddCategory}
                    className="w-full text-left p-2 rounded bg-green-500 text-white hover:bg-green-600 flex items-center gap-2"
                >
                    <MdAdd /> Add Category
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
