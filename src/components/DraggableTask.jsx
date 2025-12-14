import { useRef, useEffect } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { format } from 'date-fns';

export function DraggableTask({ task, onEdit, onDelete }) {
  const clickTimerRef = useRef(null);
  const isDraggingRef = useRef(false);
  
  const { parts, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id.toString(),
  });

  const color = (priority) => {  //  change color priority
    switch(priority) {
      case 'High': return 'text-red-700 border';
      case 'Medium': return 'text-yellow-700 border';
      case 'Low': return 'text-green-700 border ';
      default: return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  };
  
  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return 'Invalid date';
    }
  };

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  const Delete = (e) => {  // delete button
    e.stopPropagation();
    onDelete(task.id);
  };

  const Mousehandle = (e) => {
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
      clickTimerRef.current = null;
    }
    
    clickTimerRef.current = setTimeout(() => {
      if (!isDraggingRef.current) {
        onEdit(task);
      }
    }, 200); 
  };

  const Start = () => { // when the drag starts
    isDraggingRef.current = true;
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
      clickTimerRef.current = null;
    }
  };

  const End = () => {   // when the drag ends
    isDraggingRef.current = false;
  };

  useEffect(() => {
    return () => {
      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...parts}
      {...listeners}
      className={`task-card ${isDragging ? 'opacity-50' : ''}`}
      onMouseDown={Mousehandle}
      onDragStart={Start}
      onDragEnd={End}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-gray-900 text-lg">
          {task.title}
        </h3>
        <span className={`text-2xs font-medium px-2.5 py-0.5 rounded-full ${color(task.priority)}`}>
          {task.priority}
        </span>
      </div>
      
      <p className="text-gray-600 text-md mb-3 line-clamp-2">
        {task.description}
      </p>
      
      <div className="flex justify-between items-center text-md text-gray-500">
        <div>
          <span className="font-medium">Due:</span> {formatDate(task.dueDate)}
        </div>
        
        <button 
          onClick={Delete}
          className="px-4 py-2.5 bg-red-200 text-black text-2xs rounded-lg hover:bg-red-300 transition-colors"
        >
          Delete
        </button>
      </div>
      
      <div className="mt-3 text-xl text-gray-500">
        Created: {formatDate(task.createdAt)}
      </div>
  
    </div>
  );
}