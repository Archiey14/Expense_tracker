import React from "react";
import { LuTrash2, LuPencil, LuTriangleAlert } from "react-icons/lu";

// Colors per status, kept in one place so the bar and the label always agree
const STATUS_STYLES = {
  ok: { bar: "bg-primary", text: "text-violet-600" },
  warning: { bar: "bg-amber-500", text: "text-amber-600" },
  over: { bar: "bg-red-500", text: "text-red-600" },
};

const BudgetProgressCard = ({ budget, onEdit, onDelete }) => {
  const { category, icon, limit, spent, percentUsed, status } = budget;
  const styles = STATUS_STYLES[status] || STATUS_STYLES.ok;

  // Cap the visual bar at 100% so an over-budget category doesn't overflow
  // the card, but keep showing the real (uncapped) percentage in the label
  const barWidth = Math.min(percentUsed, 100);

  return (
    <div className="group p-4 rounded-xl border border-gray-200/60 hover:border-gray-300 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center text-lg bg-gray-100 rounded-full">
            {icon || "🎯"}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800">{category}</p>
            <p className="text-xs text-gray-400">
              ₹{spent.toLocaleString()} of ₹{limit.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {status === "over" && (
            <LuTriangleAlert className="text-red-500" size={16} />
          )}
          <span className={`text-sm font-semibold ${styles.text}`}>
            {percentUsed}%
          </span>

          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              className="text-gray-400 hover:text-violet-600 cursor-pointer"
              onClick={onEdit}
            >
              <LuPencil size={15} />
            </button>
            <button
              className="text-gray-400 hover:text-red-500 cursor-pointer"
              onClick={onDelete}
            >
              <LuTrash2 size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${styles.bar} rounded-full transition-all duration-300`}
          style={{ width: `${barWidth}%` }}
        />
      </div>

      {status === "over" && (
        <p className="text-xs text-red-500 mt-1.5">
          ₹{Math.abs(budget.remaining).toLocaleString()} over budget this month
        </p>
      )}
    </div>
  );
};

export default BudgetProgressCard;
