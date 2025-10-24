
import React, { useMemo } from 'react';
import type { GanttTask } from '../types';

interface GanttChartProps {
  tasks: GanttTask[];
}

const getDaysBetween = (start: Date, end: Date): number => {
    return (end.getTime() - start.getTime()) / (1000 * 3600 * 24);
};

export const GanttChart: React.FC<GanttChartProps> = ({ tasks }) => {
    const { overallStart, overallEnd, totalDays, mappedTasks } = useMemo(() => {
        if (tasks.length === 0) {
            return { overallStart: new Date(), overallEnd: new Date(), totalDays: 0, mappedTasks: [] };
        }

        const overallStart = new Date(Math.min(...tasks.map(t => t.start.getTime())));
        const overallEnd = new Date(Math.max(...tasks.map(t => t.end.getTime())));
        const totalDays = getDaysBetween(overallStart, overallEnd);

        const mappedTasks = tasks.map(task => {
            const left = (getDaysBetween(overallStart, task.start) / totalDays) * 100;
            const width = (getDaysBetween(task.start, task.end) / totalDays) * 100;
            return { ...task, left, width };
        });

        return { overallStart, overallEnd, totalDays, mappedTasks };
    }, [tasks]);

    const getStatusColor = (status: GanttTask['status']) => {
        switch (status) {
            case 'done': return 'bg-emerald-500';
            case 'active': return 'bg-cyan-500';
            case 'future': return 'bg-indigo-500';
        }
    };

    const getMonths = () => {
        const months = [];
        let currentDate = new Date(overallStart);
        currentDate.setDate(1);

        while (currentDate <= overallEnd) {
            months.push(new Date(currentDate));
            currentDate.setMonth(currentDate.getMonth() + 1);
        }
        return months;
    };
    
    const months = getMonths();

    return (
        <div className="w-full space-y-4 font-sans text-sm">
            <div className="relative h-8 grid grid-cols-12 border-b-2 border-gray-600">
                 {months.map((month, index) => {
                    const left = (getDaysBetween(overallStart, month) / totalDays) * 100;
                    if (left > 100 || left < 0) return null;
                    return (
                         <div key={index} className="absolute text-xs text-gray-400" style={{ left: `${left}%` }}>
                            {month.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
                        </div>
                    );
                })}
            </div>
            
            <div className="space-y-3">
                {mappedTasks.map((task, index) => (
                    <div key={index} className="flex items-center">
                        <div className="w-1/3 pr-4 text-gray-300 truncate">{task.name}</div>
                        <div className="w-2/3 bg-gray-700 rounded-full h-6">
                            <div 
                                className={`h-full rounded-full flex items-center justify-end pr-2 text-white text-xs ${getStatusColor(task.status)}`}
                                style={{ marginLeft: `${task.left}%`, width: `${task.width}%`, minWidth: '20px' }}
                            >
                            </div>
                        </div>
                    </div>
                ))}
            </div>

             <div className="flex justify-end space-x-4 mt-4 text-xs">
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div><span>Done</span></div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-cyan-500 mr-2"></div><span>Active</span></div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-indigo-500 mr-2"></div><span>Future</span></div>
            </div>
        </div>
    );
};
