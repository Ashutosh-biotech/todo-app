import InputTag from '../components/InputTag';
import { MdAdd } from 'react-icons/md';

const Navbar = ({ searchQuery, setSearchQuery, onNewTask }) => {
    return (
        <div className="flex w-full p-3 justify-between items-center">
            <div className="flex gap-3 items-center">
                <img src="/vite.svg" alt="" draggable={false} />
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
                    className="py-2 px-4 border border-blue-500 text-blue-500 duration-300 hover:text-white rounded cursor-pointer hover:bg-blue-600 flex items-center gap-2"
                >
                    <MdAdd /> New Task
                </button>
            </div>
        </div>
    );
}

export default Navbar;