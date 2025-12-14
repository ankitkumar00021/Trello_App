____TASK MANAGER APP____

A simple task management app like Trello. Drag and drop tasks between columns.

FEATURES :-

1. Add, edit, delete tasks
2. 3 columns: To-Do, In-Progress, Completed
3. Drag and drop between columns
4. Filter by priority and status
5. Save tasks in browser

HOW TO RUN :-

Install dependencies:
bash
npm install
Start the app:
npm run dev
Open: http://localhost:5173

_____PROJECT STRUCTURE_____ :-

text
task-manager/
├── public/
│   └── tasks.json          
├── src/
│   ├── components/
│   │   ├── Header.jsx      
│   │   ├── TaskForm.jsx   
        ├── TaskCard.jsx
│   │   ├── BoardColumn.jsx 
│   │   └── DraggableTask.jsx 
│   ├── App.jsx           
│   ├── index.css          
│   └── main.jsx           
├── index.html
├── package.json
└── README.md

HOW TO USE ?

Add Task: Click "Add Task" button
Edit Task: Click on any task
Move Task: Drag the ⋮⋮ handle between columns
Delete Task: Click Delete button on task
Filter: Use dropdowns in header

BUILD FOR PRODUCTION :-

bash
npm run build
Deploy
Push to GitHub and deploy on:

Vercel (easiest)
Netlify
GitHub Pages

TECH USED:-

React.js
@dnd-kit (drag & drop)
Tailwind CSS
date-fns