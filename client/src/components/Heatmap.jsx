import React, { useMemo } from 'react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const DAYS = ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getIntensity(count, max) {
  if (!count || count === 0) return 0;
  const ratio = count / (max || 1);
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

const intensityColors = {
  0: 'bg-white/[0.03]',
  1: 'bg-indigo-500/20',
  2: 'bg-indigo-500/40',
  3: 'bg-indigo-500/60',
  4: 'bg-indigo-500/80',
};

export default function Heatmap({ data = [], days = 365, className }) {
  const { grid, maxCount, monthLabels } = useMemo(() => {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - days + 1);

    // Build a map of date → count
    const dateMap = {};
    data.forEach((item) => {
      const key = item.date?.slice(0, 10);
      if (key) dateMap[key] = (dateMap[key] || 0) + (item.count || item.minutes || 1);
    });

    let maxCount = 0;
    const weeks = [];
    let currentWeek = [];
    const monthPositions = [];
    let lastMonth = -1;

    const cursor = new Date(startDate);
    // Align to Monday
    while (cursor.getDay() !== 1) cursor.setDate(cursor.getDate() - 1);

    while (cursor <= today || currentWeek.length > 0) {
      const key = cursor.toISOString().slice(0, 10);
      const count = dateMap[key] || 0;
      if (count > maxCount) maxCount = count;

      const month = cursor.getMonth();
      if (month !== lastMonth && cursor.getDay() === 1) {
        monthPositions.push({ index: weeks.length, label: MONTHS[month] });
        lastMonth = month;
      }

      currentWeek.push({
        date: key,
        count,
        dayOfWeek: cursor.getDay(),
        isOutside: cursor > today,
      });

      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }

      cursor.setDate(cursor.getDate() + 1);
      if (cursor > today && currentWeek.length === 0) break;
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push({ date: '', count: 0, isOutside: true });
      }
      weeks.push(currentWeek);
    }

    return { grid: weeks, maxCount, monthLabels: monthPositions };
  }, [data, days]);

  return (
    <div className={cn('overflow-x-auto', className)}>
      {/* Month labels */}
      <div className="flex mb-1 ml-8">
        {monthLabels.map((m, i) => (
          <span
            key={i}
            className="text-[10px] text-slate-500 font-medium"
            style={{ position: 'relative', left: `${m.index * 14}px` }}
          >
            {m.label}
          </span>
        ))}
      </div>
      
      <div className="flex gap-0.5">
        {/* Day labels */}
        <div className="flex flex-col gap-0.5 mr-1 shrink-0">
          {DAYS.map((d, i) => (
            <span key={i} className="text-[10px] text-slate-500 h-[12px] leading-[12px] w-6 text-right pr-1">
              {d}
            </span>
          ))}
        </div>

        {/* Grid */}
        <div className="flex gap-0.5">
          {grid.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-0.5">
              {week.map((day, di) => (
                <motion.div
                  key={di}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: wi * 0.005 + di * 0.01, duration: 0.2 }}
                  className={cn(
                    'h-[12px] w-[12px] rounded-[2px] transition-colors',
                    day.isOutside ? 'opacity-0' : intensityColors[getIntensity(day.count, maxCount)]
                  )}
                  title={day.isOutside ? '' : `${day.date}: ${day.count || 0} minutes`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-1.5 mt-3 ml-8">
        <span className="text-[10px] text-slate-500">Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={cn('h-[12px] w-[12px] rounded-[2px]', intensityColors[level])}
          />
        ))}
        <span className="text-[10px] text-slate-500">More</span>
      </div>
    </div>
  );
}
