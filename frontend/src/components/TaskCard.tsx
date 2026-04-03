import React from 'react';
import { Pencil, Trash2, CheckCircle2, Circle } from 'lucide-react';

type Task = {
  id: number;
  title: string;
  description: string;
  status: string;
  createdAt: string;
};

type TaskCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
};

export default function TaskCard({ task, onEdit, onDelete, onToggle }: TaskCardProps) {
  const isCompleted = task.status === 'completed';

  return (
    <div className={`bg-white p-4 rounded-lg shadow-sm border ${isCompleted ? 'border-green-200 bg-green-50/30' : 'border-gray-200'} transition-all`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <button 
            onClick={() => onToggle(task.id)}
            className={`mt-1 flex-shrink-0 focus:outline-none cursor-pointer ${isCompleted ? 'text-green-500 hover:text-green-600' : 'text-gray-400 hover:text-gray-500'}`}
          >
            {isCompleted ? <CheckCircle2 size={22} /> : <Circle size={22} />}
          </button>
          
          <div className="flex-1 min-w-0 overflow-hidden">
            <h3 className={`font-semibold text-lg truncate ${isCompleted ? 'line-through text-gray-500' : 'text-gray-900'}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className={`mt-1 text-sm ${isCompleted ? 'text-gray-400' : 'text-gray-600'} break-words`}>
                {task.description}
              </p>
            )}
            <div className="mt-3 flex items-center gap-2">
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                isCompleted ? 'bg-green-100 text-green-800' : 
                task.status === 'in_progress' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {task.status.replace('_', ' ').toUpperCase()}
              </span>
              <span className="text-xs text-gray-400">
                {new Date(task.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-shrink-0 items-center space-x-2">
          <button 
            onClick={() => onEdit(task)}
            className="p-1.5 text-gray-400 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors focus:outline-none cursor-pointer"
            title="Edit Task"
          >
            <Pencil size={18} />
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors focus:outline-none cursor-pointer"
            title="Delete Task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
