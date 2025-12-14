import { format } from 'date-fns';
import { Draggable } from 'react-beautiful-dnd';

const TaskCard = ({ task, index, onEdit, onDelete }) => {
  
  const priority = (priority) => {
    switch(priority) {
      case 'High': return 'text-red-700 border ';
      case 'Medium': return 'text-yellow-700 border';
      case 'Low': return 'text-green-700 border ';
      default: return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  };
  
  const formatDate = (dateString) => {
    try{
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch{
      return 'Invalid date';
    }
  };
  
  const deleteClick = (e) => {
    e.stopPropagation();
    onDelete(task.id);
  };

  const handleClick = () => {
    onEdit(task);
  };

  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`task-card ${snapshot.isDragging ? 'opacity-80 rotate-2' : ''}`}
          onClick={handleClick}
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-900 text-lg">
              {task.title}
            </h3>
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${priority(task.priority)}`}>
              {task.priority}
            </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {task.description}
          </p>
          
          <div className="flex justify-between items-center text-sm text-gray-500">
            <div>
              <span className="font-medium">Due:</span> {formatDate(task.dueDate)}
            </div>
            
            <button 
              onClick={deleteClick}
              className="delete-btn px-3 py-1.5 bg-red-100 text-black text-xs rounded-lg hover:bg-red-200 transition-colors"
            >
              Delete
            </button>
          </div>
          
          <div className="mt-2 text-xs text-gray-400">
            Created: {formatDate(task.createdAt)}
          </div>
          
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;