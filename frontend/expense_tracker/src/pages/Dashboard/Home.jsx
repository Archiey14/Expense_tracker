import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { IoMdCard } from "react-icons/io";
import { LuHandCoins, LuWalletMinimal, LuArrowRight } from "react-icons/lu";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import InfoCard from "../../components/layouts/InfoCard";
import RecentTransactions from "./RecentTransactions";
import TransactionChart from "../../components/cards/TransactionChart";
import BudgetProgressCard from "../../components/cards/BudgetProgressCard";
import SavingsPieChart from "../../components/cards/SavingsPieChart";
import { getDashboardData } from "../../services/transactionService";
import { getBudgets } from "../../services/budgetService";
import { addThousandsSeparator } from "../../utils/helper";

const Home = () => {
  useUserAuth();

  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading]             = useState(false);
  const [budgets, setBudgets]             = useState([]);

  // StrictMode double-invokes effects in dev — this guard ensures we only
  // fetch once per real mount so we don't fire duplicate API calls
  const didInitialFetch = useRef(false);

  /**
   * Loads summary data for the dashboard (totals, chart, recent transactions).
   */
  const fetchDashboardData = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const data = await getDashboardData();
      if (data) setDashboardData(data);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
      toast.error("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Loads the user's budgets for the preview section below the chart.
   */
  const fetchBudgets = async () => {
    try {
      const data = await getBudgets();
      setBudgets(data);
    } catch (error) {
      console.error("Failed to load budgets:", error);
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

        {/* Chart + Recent Transactions side by side */}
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

        {/* Budget preview — only shown once at least one budget exists */}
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
                <BudgetProgressCard
                  key={budget._id}
                  budget={budget}
                  onEdit={() => navigate("/budgets")}
                  onDelete={() => navigate("/budgets")}
                />
              ))}
            </div>
          </div>
        )}

        {/* Savings pie chart — only shown when monthly data is available */}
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
