import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { LuPiggyBank } from "react-icons/lu";
import { addThousandsSeparator } from "../../utils/helper";

const COLORS = [
  "#7c3aed", "#a78bfa", "#c4b5fd", "#8b5cf6",
  "#6d28d9", "#ddd6fe", "#4c1d95", "#9f7aea",
  "#5b21b6", "#e9d5ff", "#3730a3", "#312e81",
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="bg-white px-4 py-3 rounded-lg shadow-lg border border-gray-100">
      <p className="text-xs font-medium text-gray-800">{item.name}</p>
      <p className="text-xs text-violet-600 font-semibold mt-1">
        ₹{addThousandsSeparator(item.value)} saved
      </p>
    </div>
  );
};

// Savings = income - expense per month. Only months with positive savings
// are shown, since a slice can't meaningfully represent a deficit month.
const SavingsPieChart = ({ data }) => {
  const savingsData = (data || [])
    .map((d) => ({ month: d.month, savings: (d.income || 0) - (d.expense || 0) }))
    .filter((d) => d.savings > 0);

  const bestMonth = savingsData.length
    ? savingsData.reduce((max, d) => (d.savings > max.savings ? d : max), savingsData[0])
    : null;

  return (
    <div className="card h-full">
      <h5 className="text-lg font-semibold">Savings by Month</h5>
      <p className="text-xs text-gray-400 mt-1">Income minus expense, month by month</p>

      {bestMonth && (
        <div className="flex items-center gap-2 mt-3 text-sm text-violet-700 bg-violet-50 rounded-lg px-3 py-2 w-fit">
          <LuPiggyBank className="text-base shrink-0" />
          <span>
            Best month: <span className="font-semibold">{bestMonth.month}</span> — ₹
            {addThousandsSeparator(bestMonth.savings)} saved
          </span>
        </div>
      )}

      {savingsData.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <LuPiggyBank className="text-gray-300" size={32} />
          <p className="text-sm text-gray-400 mt-3">
            No months with positive savings yet.
          </p>
        </div>
      ) : (
        <div className="mt-4 w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={savingsData}
                dataKey="savings"
                nameKey="month"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label={({ month, percent }) => `${month} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {savingsData.map((entry, index) => (
                  <Cell key={entry.month} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default SavingsPieChart;
