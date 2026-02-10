import { MdAdd } from 'react-icons/md';

const Sidebar = ({ activeSection, setActiveSection, categories, onAddCategory }) => {
    return (
        <div className="w-64 bg-gray-100 h-full p-4 overflow-auto">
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
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveSection(`category-${cat}`)}
                        className={`w-full text-left p-2 rounded ${activeSection === `category-${cat}` ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
                    >
                        {cat}
                    </button>
                ))}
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
