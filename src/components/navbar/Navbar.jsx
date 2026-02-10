import InputTag from '../components/InputTag';
import { MdAdd } from 'react-icons/md';

const Navbar = ({ searchQuery, setSearchQuery, onNewTask }) => {
    return (
        <div className="flex w-full p-3 justify-between items-center bg-white shadow">
            <div className="flex gap-3 items-center">
                <img src="/vite.svg" alt="" />
                <h1 className="text-xl font-bold">Todo App</h1>
            </div>
            <div className="flex-1 flex justify-center">
                <InputTag
                    label="Search tasks"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-96"
                />
            </div>
            <div>
                <button
                    type="button"
                    onClick={onNewTask}
                    className="p-3 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600 flex items-center gap-2"
                >
                    <MdAdd /> New Task
                </button>
            </div>
        </div>
    );
}

export default Navbar;