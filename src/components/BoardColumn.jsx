import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { DraggableTask } from './DraggableTask';

const BoardColumn = ({ cTitle, tasks, columnId, onEdit, onDelete }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: columnId,
  });

  const color = (cTitle) => {  //cTitle= column title
    switch(cTitle) {
      case 'To-Do': return 'text-black-800';
      case 'In-Progress': return 'text-black-800';
      case 'Completed': return 'text-black-800';
      default: return 'text-gray-800';
    }
  };

  return (
    <div 
      ref={setNodeRef}
      className={`board-column ${isOver ? 'drag-over' : ''}`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">{cTitle}</h2>
        <span className={`text-md font-medium px-3 py-1 rounded-full ${color(cTitle)}`}>
          {tasks.length} tasks
        </span>
      </div>
      
      <div className="min-h-[500px] space-y-3">
        {tasks.map((task) => (
          <DraggableTask
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
        {tasks.length === 0 && (
          <div className="text-center text-gray-400 py-8">
            No tasks in this column
          </div>
        )}
      </div>
    </div>
  );
};

export default BoardColumn;