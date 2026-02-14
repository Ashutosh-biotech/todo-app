import { useState, useEffect } from 'react';
import Navbar from "./components/navbar/Navbar";
import Sidebar from "./components/sidebar/Sidebar";
import TodoList from "./components/main/TodoList";
import TodoModal from "./components/main/TodoModal";
import CategoryModal from "./components/sidebar/CategoryModal";

function App() {
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : [];
    });
    const [categories, setCategories] = useState(() => {
        const saved = localStorage.getItem('categories');
        return saved ? JSON.parse(saved) : ['General', 'Work', 'Personal'];
    });
    const [activeSection, setActiveSection] = useState('pending');
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
    const [editTodo, setEditTodo] = useState(null);

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    useEffect(() => {
        localStorage.setItem('categories', JSON.stringify(categories));
    }, [categories]);

    const addTodo = ({ text, category, priority }) => {
        const newTodo = {
            id: Date.now(),
            text,
            category,
            priority,
            completed: false,
            starred: false
        };
        setTodos([...todos, newTodo]);
    };

    const updateTodo = (updatedTodo) => {
        setTodos(todos.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo));
        setEditTodo(null);
    };

    const toggleStar = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, starred: !todo.starred } : todo
        ));
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const handleEdit = (todo) => {
        setEditTodo(todo);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditTodo(null);
    };

    const addCategory = (name) => {
        if (name && !categories.includes(name)) {
            setCategories([...categories, name]);
        }
    };

    const deleteCategory = (name) => {
        const categoryTodos = todos.filter(todo => todo.category === name);
        if (categoryTodos.length > 0) {
            const confirmed = window.confirm(`This category has ${categoryTodos.length} task(s). Deleting it will also delete all associated tasks. Continue?`);
            if (!confirmed) return;
            setTodos(todos.filter(todo => todo.category !== name));
        }
        setCategories(categories.filter(cat => cat !== name));
        if (activeSection === `category-${name}`) {
            setActiveSection('all');
        }
    };

    const getFilteredTodos = () => {
        let filtered = todos;

        if (activeSection === 'starred') {
            filtered = todos.filter(todo => todo.starred);
        } else if (activeSection === 'completed') {
            filtered = todos.filter(todo => todo.completed);
        } else if (activeSection === 'pending') {
            filtered = todos.filter(todo => !todo.completed);
        } else if (activeSection.startsWith('priority-')) {
            const priority = activeSection.replace('priority-', '');
            filtered = todos.filter(todo => todo.priority === priority);
        } else if (activeSection.startsWith('category-')) {
            const category = activeSection.replace('category-', '');
            filtered = todos.filter(todo => todo.category === category);
        }

        if (searchQuery) {
            filtered = filtered.filter(todo =>
                todo.text.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        return filtered;
    };

    return (
        <div className="flex flex-col h-screen">
            <Navbar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onNewTask={() => setIsModalOpen(true)}
            />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar
                    activeSection={activeSection}
                    setActiveSection={setActiveSection}
                    categories={categories}
                    onAddCategory={() => setIsCategoryModalOpen(true)}
                    onDeleteCategory={deleteCategory}
                    todos={todos}
                />
                <div className="flex-1 p-6 overflow-auto bg-gray-200 m-2 rounded-xl">
                    <TodoList
                        todos={getFilteredTodos()}
                        onToggle={toggleTodo}
                        onDelete={deleteTodo}
                        onEdit={handleEdit}
                        onToggleStar={toggleStar}
                    />
                </div>
            </div>
            <TodoModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onAdd={addTodo}
                onUpdate={updateTodo}
                categories={categories}
                editTodo={editTodo}
            />
            <CategoryModal
                isOpen={isCategoryModalOpen}
                onClose={() => setIsCategoryModalOpen(false)}
                onAdd={addCategory}
            />
        </div>
    );
}

export default App
