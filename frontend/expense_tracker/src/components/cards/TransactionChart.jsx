import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { LuArrowRight } from "react-icons/lu";

const TransactionChart = ({ data, onViewMore }) => {
  // Fallback data if no data is provided
  const chartData = data || [
    { month: "Jan", income: 3200, expense: 2800 },
    { month: "Feb", income: 4100, expense: 3500 },
    { month: "Mar", income: 5400, expense: 4200 },
    { month: "Apr", income: 5400, expense: 5400 },
    { month: "May", income: 2100, expense: 1800 },
    { month: "Jun", income: 6200, expense: 4800 },
    { month: "Jul", income: 6800, expense: 5200 },
  ];

  // Reflect the actual range covered by the chart data instead of a
  // hardcoded label, so the caption never lies about what's shown.
  const rangeLabel =
    chartData.length > 0
      ? `${chartData[0].month} to ${chartData[chartData.length - 1].month}`
      : "";

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const data = payload[0].payload;
    return (
      <div className="bg-white px-4 py-3 rounded-lg shadow-lg border border-gray-100">
        <p className="text-xs font-medium text-gray-800 mb-2">{data.month}</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Income</span>
            <span className="text-xs font-semibold text-violet-500">
              ₹{data.income?.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Expense</span>
            <span className="text-xs font-semibold text-purple-800">
              ₹{data.expense?.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="card h-full">
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-lg font-semibold">All Transactions</h5>
          <p className="text-xs text-gray-400 mt-1">
            {rangeLabel}
          </p>
        </div>

        {onViewMore && (
          <button className="card-btn" onClick={onViewMore}>
            View More <LuArrowRight className="text-base" />
          </button>
        )}
      </div>

      <div className="mt-6 w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barGap={0} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "transparent" }} />
            <Bar dataKey="expense" fill="#7c3aed" radius={[4, 4, 0, 0]} />
            <Bar dataKey="income" fill="#c4b5fd" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TransactionChart;
