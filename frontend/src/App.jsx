
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import api from "./services/api";
import AdminReturns from "./pages/admin/AdminReturns";
import MyOrders from "./pages/customer/MyOrders";
import CreateOrder from "./pages/customer/CreateOrder";
import MyReturns from "./pages/customer/MyReturns";
import CreateReturn from "./pages/customer/CreateReturn";
import Refunds from "./pages/customer/Refunds";


function Dashboard() {
  const user = JSON.parse(sessionStorage.getItem("user") || "null");
  const isAdmin = user?.role === "ADMIN";

  const [orders, setOrders] = useState([]);
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        if (isAdmin) {
          const response = await api.get("/returns/admin/all");
          setReturns(Array.isArray(response.data) ? response.data : []);
        } else {
          const [ordersResponse, returnsResponse] = await Promise.all([
            api.get("/orders/my"),
            api.get("/returns/my"),
          ]);

          setOrders(Array.isArray(ordersResponse.data) ? ordersResponse.data : []);
          setReturns(Array.isArray(returnsResponse.data) ? returnsResponse.data : []);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [isAdmin]);

  const countStatus = (status) =>
    returns.filter((item) => item.status === status).length;

  const stats = isAdmin
    ? [
        { title: "Total Returns", value: returns.length },
        { title: "Pending Approvals", value: countStatus("RETURN_REQUESTED") },
        { title: "Approved Returns", value: countStatus("APPROVED") },
        { title: "Completed Returns", value: countStatus("COMPLETED") },
      ]
    : [
        { title: "Total Orders", value: orders.length },
        { title: "Total Returns", value: returns.length },
        { title: "Pending Requests", value: countStatus("RETURN_REQUESTED") },
      ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />

      <main className="flex-1 p-8">
        <header className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              {isAdmin ? "Admin Dashboard" : "Dashboard"}
            </h2>
            <p className="text-slate-500 mt-1">
              Welcome to ReturnLoop
            </p>
          </div>

          <div className="bg-white border rounded-full px-4 py-2 text-sm font-medium">
            {isAdmin ? "Admin" : "Customer"}
          </div>
        </header>

        {loading ? (
          <p className="mt-10 text-slate-500">Loading dashboard...</p>
        ) : error ? (
          <p className="mt-10 text-red-600">{error}</p>
        ) : (
          <>
            <section className={`grid grid-cols-1 md:grid-cols-2 ${isAdmin ? "xl:grid-cols-4" : "xl:grid-cols-3"} gap-6 mt-10`}>
              {stats.map((stat) => (
                <div key={stat.title} className="bg-white p-6 rounded-xl border shadow-sm">
                  <p className="text-slate-500 text-sm">{stat.title}</p>
                  <h3 className="text-3xl font-bold mt-3 text-slate-900">
                    {stat.value}
                  </h3>
                </div>
              ))}
            </section>

            <section className="mt-10 bg-white border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                {isAdmin ? "Recent Return Requests" : "Recent Returns"}
              </h3>

              {returns.length === 0 ? (
                <p className="text-slate-500 mt-3">No return requests found.</p>
              ) : (
                <div className="mt-4 space-y-4">
                  {returns.slice(0, 5).map((item) => (
                    <div key={item.id} className="flex justify-between items-center border-b last:border-0 pb-3">
                      <span className="text-sm text-slate-700">
                        Return #{item.id}
                      </span>
                      <span className="text-sm font-medium text-green-700">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/returns" element={<AdminReturns />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/orders/create" element={<CreateOrder />} />
        <Route path="/returns" element={<MyReturns />} />
        <Route path="/returns/create" element={<CreateReturn />} />
        <Route path="/refunds" element={<Refunds />} />
      </Routes>
    </BrowserRouter>
  );
}
