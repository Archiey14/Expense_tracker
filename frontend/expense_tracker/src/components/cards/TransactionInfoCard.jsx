import React from "react";
import {
  LuTrendingUp,
  LuTrendingDown,
  LuTrash2,
  LuPencil,
  LuWalletMinimal,
  LuHandCoins,
} from "react-icons/lu";

const TransactionInfoCard = ({
  title,
  icon,
  date,
  amount,
  type,
  hideDeleteBtn,
  onDelete,
  onEdit,
}) => {
  const getAmountStyles = () =>
    type === "income" ? "bg-green-50 text-green-500" : "bg-red-50 text-red-500";

  // Match the icon used for this transaction type in the sidebar nav,
  // so "no icon set" still looks intentional instead of generic.
  const DefaultIcon = type === "income" ? LuWalletMinimal : LuHandCoins;

  return (
    <div className="group relative flex items-center gap-4 mt-2 p-3 rounded-lg hover:bg-gray-100/60">
      <div className="w-12 h-12 flex items-center justify-center text-2xl text-gray-800 bg-gray-100 rounded-full">
        {icon ? (
          icon.startsWith("http") || icon.startsWith("/") ? (
            <img src={icon} alt={title} className="w-6 h-6" />
          ) : (
            <span>{icon}</span>
          )
        ) : (
          <DefaultIcon className="text-xl" />)}
      </div>

      <div className="flex-1 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-700 font-medium">{title}</p>
          <p className="text-xs text-gray-400 mt-1">{date}</p>
        </div>

        <div className="flex items-center gap-2">
          {onEdit && (
            <button
              className="text-gray-400 hover:text-violet-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              onClick={onEdit}
            >
              <LuPencil size={16} />
            </button>
          )}

          {!hideDeleteBtn && (
            <button
              className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              onClick={onDelete}
            >
              <LuTrash2 size={18} />
            </button>
          )}

          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${getAmountStyles()}`}
          >
            <h6 className="text-xs font-medium">
              {type === "income" ? "+₹" : "-₹ "}{amount}
            </h6>
            {type === "income" ? <LuTrendingUp /> : <LuTrendingDown />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionInfoCard;