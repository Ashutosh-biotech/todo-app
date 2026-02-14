# 📝 Todo App

A modern, feature-rich todo application built with React and Tailwind CSS. Keep track of your daily tasks with style and efficiency!

## ✨ Features

### Core Functionality
- **Task Management** - Create, edit, delete, and mark tasks as complete
- **Smart Search** - Quickly find tasks with real-time search functionality
- **Star Important Tasks** - Mark your priority tasks with a star for quick access
- **LocalStorage Persistence** - Your tasks are automatically saved and persist across sessions

### Organization
- **Categories** - Organize tasks into custom categories (Work, Personal, etc.)
- **Priority Levels** - Assign High, Medium, or Low priority to each task
- **Visual Priority Indicators** - Color-coded borders (Red, Yellow, Green) for easy identification
- **Multiple Views** - Filter tasks by:
  - All Tasks
  - Starred
  - Completed
  - Pending
  - Priority (High/Medium/Low)
  - Category

### User Experience
- **Floating Labels** - Clean, modern input fields with animated labels
- **Hover Actions** - Edit and delete buttons appear on hover for a clutter-free interface
- **Task Count** - See the number of tasks in each category at a glance
- **Responsive Design** - Works seamlessly across different screen sizes

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/Ashutosh-biotech/todo-app.git
cd todo-app
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🎯 How to Use

### Creating a Task
1. Click the "+ New Task" button in the navbar
2. Enter your task details:
   - Task description
   - Category
   - Priority level
3. Click "Add Task"

### Managing Tasks
- **Complete a task** - Click the checkbox
- **Star a task** - Click the star icon
- **Edit a task** - Hover over the task and click the edit icon
- **Delete a task** - Hover over the task and click the delete icon

### Categories
- **Add a category** - Click "+ Add Category" in the sidebar
- **Delete a category** - Hover over a category and click the delete icon
  - Note: Deleting a category will also delete all associated tasks (with confirmation)

### Filtering
Use the sidebar to filter tasks by:
- Status (All, Starred, Completed, Pending)
- Priority (High, Medium, Low)
- Category (Custom categories)

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library
- **LocalStorage API** - Data persistence

## 📁 Project Structure

```
todo-app/
├── src/
│   ├── components/
│   │   ├── components/
│   │   │   └── InputTag.jsx       # Reusable input component
│   │   ├── main/
│   │   │   ├── TodoList.jsx       # Task list display
│   │   │   └── TodoModal.jsx      # Add/Edit task modal
│   │   ├── navbar/
│   │   │   └── Navbar.jsx         # Top navigation bar
│   │   └── sidebar/
│   │       ├── Sidebar.jsx        # Sidebar navigation
│   │       └── CategoryModal.jsx  # Add category modal
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # App entry point
│   └── index.css                  # Global styles
└── package.json
```

## 🎨 Design Highlights

- **Color-coded priorities** - Visual borders help you identify task urgency at a glance
- **Smooth animations** - Transitions and hover effects for a polished feel
- **Clean interface** - Actions appear only when needed, keeping the UI minimal
- **Accessible forms** - Floating labels improve usability and accessibility

## 🤝 Contributing

Feel free to fork this project and submit pull requests. All contributions are welcome!

## 📝 License

This project is open source and available under the MIT License.

---

Built with ❤️ using React and Tailwind CSS
