import React from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import ApplicationCard from './ApplicationCard';
import { MoreHorizontal, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';

const COLUMNS = [
  { id: 'Applied', title: 'Applied', color: 'blue', hint: 'You started 🚀' },
  { id: 'Phone Screen', title: 'Screening', color: 'indigo', hint: 'Getting noticed 👀' },
  { id: 'Interview', title: 'Interview', color: 'purple', hint: 'You’re close 🔥' },
  { id: 'Offer', title: 'Offer', color: 'emerald', hint: 'Winning 🎉' },
  { id: 'Rejected', title: 'Archived', color: 'rose', hint: 'Keep going 💪' },
];

interface KanbanBoardProps {
  applications: any[];
  onStatusChange: (id: string, status: string) => void;
  onCardClick: (app: any) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({
  applications,
  onStatusChange,
  onCardClick,
}) => {
  const [activeId, setActiveId] = React.useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const activeApp = applications.find((app) => app._id === active.id);

      const targetColumn =
        COLUMNS.find((col) => col.id === over.id)?.id ||
        applications.find((app) => app._id === over.id)?.status;

      if (targetColumn && activeApp.status !== targetColumn) {
        onStatusChange(active.id as string, targetColumn);
      }
    }

    setActiveId(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 min-h-[calc(100vh-220px)]">

        {COLUMNS.map((column) => {
          const columnApps = applications.filter(
            (app) => app.status === column.id
          );

          return (
            <div key={column.id} className="flex flex-col gap-4">

              {/* COLUMN HEADER */}
              <div className="flex items-center justify-between px-2">

                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <div
                      className={clsx(
                        "w-2.5 h-2.5 rounded-full",
                        column.color === 'blue' && "bg-blue-500",
                        column.color === 'indigo' && "bg-indigo-500",
                        column.color === 'purple' && "bg-purple-500",
                        column.color === 'emerald' && "bg-emerald-500",
                        column.color === 'rose' && "bg-rose-500"
                      )}
                    />

                    <h3 className="text-sm font-semibold text-slate-300">
                      {column.title}
                    </h3>

                    <span className="px-2 py-0.5 bg-slate-800/70 text-slate-400 text-xs rounded-full">
                      {columnApps.length}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500 mt-1">
                    {column.hint}
                  </p>
                </div>

                <button className="text-slate-600 hover:text-slate-400 transition">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              {/* COLUMN BODY */}
              <div
                className="flex flex-col gap-3 p-3 rounded-2xl 
                bg-slate-900/40 border border-slate-800/60 
                backdrop-blur-xl min-h-[300px] transition"
              >
                <SortableContext
                  items={columnApps.map((app) => app._id)}
                  strategy={verticalListSortingStrategy}
                >
                  {columnApps.map((app) => (
                    <ApplicationCard
                      key={app._id}
                      application={app}
                      onClick={onCardClick}
                    />
                  ))}
                </SortableContext>

                {/* EMPTY STATE */}
                {columnApps.length === 0 && (
                  <div className="flex flex-col items-center justify-center flex-1 text-center py-10">

                    <div className="p-3 bg-slate-800/50 rounded-full mb-3">
                      <Sparkles className="w-5 h-5 text-slate-600" />
                    </div>

                    <p className="text-xs text-slate-500 max-w-[140px]">
                      Nothing here yet
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* DRAG PREVIEW */}
      <DragOverlay>
        {activeId ? (
          <div className="scale-105 rotate-2 opacity-90 shadow-2xl">
            <ApplicationCard
              application={applications.find((a) => a._id === activeId)}
              onClick={() => {}}
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default KanbanBoard;