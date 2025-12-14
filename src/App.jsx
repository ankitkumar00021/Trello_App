import { useState, useEffect } from 'react';
import { DndContext, DragOverlay, closestCorners } from '@dnd-kit/core';
import Header from './components/Header';
import BoardColumn from './components/BoardColumn';
import TaskForm from './components/TaskForm';
import { format, parseISO } from 'date-fns';

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const loading = async () => { //load task from local storage or tasks.json
      try{
        const response = await fetch('/tasks.json');
        const Tasks0 = await response.json(); // initial tasks.json
        const Task1 = localStorage.getItem('taskManagerTasks'); //after task from Local Storage
        
        if(Task1) {
          setTasks(JSON.parse(Task1));
        }else{
          setTasks(Tasks0);
          localStorage.setItem('taskManagerTasks', JSON.stringify(Tasks0));
        }
      }catch(error) {
        console.error('Error loading tasks:', error);
        const Task1 = localStorage.getItem('taskManagerTasks');
        if (Task1) {
          setTasks(JSON.parse(Task1));
        } else {
          setTasks([]);
        }
      }
    };
    
    loading();
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('taskManagerTasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  const addTask = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const editTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const saveTask = (taskData) => {
    const existingTasks = tasks.filter(t => 
      t.status === taskData.status && 
      t.title.toLowerCase() === taskData.title.toLowerCase()
    );
    
    if (existingTasks.length > 0 && (!editingTask || editingTask.id !== taskData.id)) {
      const newTitle = `${taskData.title} (${existingTasks.length + 1})`;
      taskData = { ...taskData, title: newTitle };
    }

    if (editingTask) {
      setTasks(prev => prev.map(task => 
        task.id === taskData.id ? { ...taskData, id: taskData.id } : task
      ));
    } else {
      const newTask = {
        ...taskData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      };
      setTasks(prev => [...prev, newTask]);
    }
    
    setShowForm(false);
    setEditingTask(null);
  };

  const deleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(prev => prev.filter(task => task.id !== taskId));
    }
  };

  const dragS = (event) => {  //dragging start
    setActiveId(event.active.id);
  };

  const dragE = (event) => {   //dragging End
    const { active, over } = event;
    setActiveId(null);

    if(!over) return;

    const taskId = parseInt(active.id);
    const newStatus = over.id;
    const task = tasks.find(t => t.id === taskId);
    if(task && task.status !== newStatus) {
      if (['To-Do', 'In-Progress', 'Completed'].includes(newStatus)) {
        setTasks(prev => prev.map(t => 
          t.id === taskId ? { ...t, status: newStatus } : t
        ));
      }
    }
  };

  const filterTask = (status) => {
    let filteredTasks = tasks.filter(task => task.status === status);
    
    if(filterPriority !== 'all') {
      filteredTasks = filteredTasks.filter(task => task.priority === filterPriority);
    }

    if(filterStatus !== 'all') {
      filteredTasks = filteredTasks.filter(task => task.status === filterStatus);
    }

    switch (sortBy) {
      case 'oldest':
        filteredTasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'newest':
        filteredTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'dueDate':
        filteredTasks.sort((a, b) => {
          const dateA = parseISO(a.dueDate);
          const dateB = parseISO(b.dueDate);
          return dateA - dateB;
        });
        break;
      default:
        break;
    }

    return filteredTasks;
  };

  const todoTasks = filterTask('To-Do');
  const inProgressTasks = filterTask('In-Progress');
  const completedTasks = filterTask('Completed');

  // Get the active task for DragOverlay
  const activeTask = activeId ? tasks.find(task => task.id.toString() === activeId) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header 
        onAddTask={addTask}
        filterPriority={filterPriority}
        setFilterPriority={setFilterPriority}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DndContext 
          collisionDetection={closestCorners}
          onDragStart={dragS}
          onDragEnd={dragE}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BoardColumn
              title="To-Do"
              tasks={todoTasks}
              columnId="To-Do"
              onEdit={editTask}
              onDelete={deleteTask}
            />
            
            <BoardColumn
              title="In-Progress"
              tasks={inProgressTasks}
              columnId="In-Progress"
              onEdit={editTask}
              onDelete={deleteTask}
            />
            
            <BoardColumn
              title="Completed"
              tasks={completedTasks}
              columnId="Completed"
              onEdit={editTask}
              onDelete={deleteTask}
            />
          </div>

          <DragOverlay>
            {activeTask && (
              <div className="task-card opacity-80 rotate-3 shadow-xl">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {activeTask.title}
                  </h3>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                    activeTask.priority === 'High' ? 'bg-red-50 text-red-700' :
                    activeTask.priority === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
                    'bg-green-50 text-green-700'
                  }`}>
                    {activeTask.priority}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {activeTask.description}
                </p>
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Due:</span> {format(new Date(activeTask.dueDate), 'MMM dd, yyyy')}
                </div>
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </main>
      
      {showForm && (
        <TaskForm
          task={editingTask}
          onSave={saveTask}
          onClose={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}

export default App;