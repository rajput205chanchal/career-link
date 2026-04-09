import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Calendar, MapPin, ExternalLink, MoreVertical } from 'lucide-react';
import { clsx } from 'clsx';

interface ApplicationCardProps {
  application: any;
  onClick: (app: any) => void;
}

const ApplicationCard: React.FC<ApplicationCardProps> = ({ application, onClick }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: application._id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: isDragging ? 50 : undefined,
  } : undefined;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx(
        "kanban-card group hover:shadow-lg transition-all flex flex-col h-full min-h-[200px]",
        isDragging && "opacity-50 ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-950 scale-105"
      )}
      onClick={() => onClick(application)}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-slate-100 group-hover:text-blue-400 transition-colors leading-tight">
            {application.role}
          </h3>
          <p className="text-sm text-slate-400 font-medium mt-1">{application.company}</p>
        </div>
        <button 
          className="p-1 text-slate-500 hover:text-slate-300 rounded-md hover:bg-slate-700/50 transition-all"
          {...listeners}
          {...attributes}
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {application.skills?.slice(0, 7).map((skill: string, i: number) => (
          <span key={i} className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-500/20">
            {skill}
          </span>
        ))}
        {application.skills?.length > 7 && (
          <span className="text-[10px] text-slate-500 font-bold self-center">
            +{application.skills.length - 7}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-700/50">
        <div className="flex items-center gap-3 text-[11px] text-slate-500 font-medium">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatDate(application.dateApplied)}
          </div>
          {application.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {application.location}
            </div>
          )}
        </div>
        
        {application.jdLink && (
          <a 
            href={application.jdLink} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 text-slate-400 hover:text-blue-400 rounded-lg hover:bg-blue-400/10 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
};

export default ApplicationCard;
