import React, { useEffect, useRef, useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import { useNavigate } from "react-router-dom";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";
import InfoCard from "../../components/layouts/InfoCard";
import { IoMdCard } from "react-icons/io";
import { LuHandCoins, LuWalletMinimal,LuArrowRight } from "react-icons/lu";
import { addThousandsSeparator } from "../../utils/helper";
import RecentTransactions from "./RecentTransactions";
import TransactionChart from "../../components/cards/TransactionChart";
import BudgetProgressCard from "../../components/cards/BudgetProgressCard";
import SavingsPieChart from "../../components/cards/SavingsPieChart";
import { API_PATHS as PATHS } from "../../utils/apiPaths";

const Home = () => {
  useUserAuth();

  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [budgets, setBudgets] = useState([]);
  // See Budgets.jsx for why this guard exists: StrictMode double-invokes
  // effects in dev, and fetchBudgets fires a toast as a side effect.
  const didInitialFetch = useRef(false);

  const fetchDashboardData = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.TRANSACTIONS.GET_DASHBOARD);
      if (response.data) {
        setDashboardData(response.data);
      }
    } catch (error) {
      console.log("Something went wrong. Please try again.", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBudgets = async () => {
    try {
      const response = await axiosInstance.get(PATHS.BUDGETS.GET_ALL);
      const data = response.data || [];
      setBudgets(data);
    } catch (error) {
      console.log("Failed to load budgets", error);
    }
  };

  useEffect(() => {
    if (didInitialFetch.current) return;
    didInitialFetch.current = true;
    fetchDashboardData();
    fetchBudgets();
  }, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 mx-auto">

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InfoCard
            icon={<IoMdCard />}
            label="Total Balance"
            value={addThousandsSeparator(dashboardData?.totalBalance || 0)}
            color="bg-primary"
          />
          <InfoCard
            icon={<LuWalletMinimal />}
            label="Total Income"
            value={addThousandsSeparator(dashboardData?.totalIncome || 0)}
            color="bg-orange-500"
          />
          <InfoCard
            icon={<LuHandCoins />}
            label="Total Expense"
            value={addThousandsSeparator(dashboardData?.totalExpense || 0)}
            color="bg-red-500"
          />
        </div>

        {/* Chart + Recent Transactions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <RecentTransactions
            transactions={dashboardData?.recentTransactions}
            onSeeMore={() => navigate("/transactions")}
          />

          <TransactionChart
            data={dashboardData?.monthlyData}
            onViewMore={() => navigate("/transactions")}
          />
        </div>

        {/* Only show this card once the user has actually set a budget */}
        {budgets.length > 0 && (
          <div className="card mt-6">
            <div className="flex items-center justify-between">
              <h5 className="text-lg font-semibold">Budgets</h5>
              <button className="card-btn" onClick={() => navigate("/budgets")}>
                View All <LuArrowRight className="text-base" />
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {budgets.slice(0, 3).map((budget) => (
                <BudgetProgressCard key={budget._id} budget={budget} onEdit={() => navigate("/budgets")} onDelete={() => navigate("/budgets")} />
              ))}
            </div>
          </div>
        )}

        {/* Savings pie chart — shows which month had the most savings */}
        {dashboardData?.monthlyData?.length > 0 && (
          <div className="mt-6">
            <SavingsPieChart data={dashboardData.monthlyData} />
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default Home;
