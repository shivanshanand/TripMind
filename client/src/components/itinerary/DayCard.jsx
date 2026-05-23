import { useState } from "react";

import { motion } from "framer-motion";

const DayCard = ({ day, index = 0 }) => {
  const [expanded, setExpanded] = useState(index < 2);

  const visibleActivities = expanded
    ? day.activities
    : day.activities.slice(0, 2);
  const hasMore = day.activities.length > 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="relative border-l border-cyan-300/40 pb-10 pl-6 sm:pl-8"
    >
      <div className="absolute -left-2 top-2 h-4 w-4 rounded-full border-4 border-slate-950 bg-cyan-300 shadow-lg shadow-cyan-300/30" />

      <motion.div
        whileHover={{ y: -4 }}
        className="rounded-[1.5rem] border border-white/10 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20 transition sm:p-6"
      >
        <button
          onClick={() => setExpanded((value) => !value)}
          className="flex w-full items-start justify-between gap-4 text-left"
        >
          <div>
            <p className="mb-2 font-semibold text-cyan-300">Day {day.day}</p>

            <h3 className="text-2xl font-bold leading-snug">{day.title}</h3>
          </div>

          <span className="no-print rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
            {expanded ? "Hide" : "Open"}
          </span>
        </button>

        <div className="mt-5 space-y-4">
          {visibleActivities.map((activity, activityIndex) => (
            <div key={activityIndex} className="flex gap-3">
              <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-300" />

              <p className="leading-relaxed text-slate-300">{activity}</p>
            </div>
          ))}
        </div>

        {!expanded && hasMore && (
          <button
            onClick={() => setExpanded(true)}
            className="no-print mt-5 text-sm font-semibold text-amber-200"
          >
            Show {day.activities.length - 2} more activities
          </button>
        )}
      </motion.div>
    </motion.div>
  );
};

export default DayCard;
