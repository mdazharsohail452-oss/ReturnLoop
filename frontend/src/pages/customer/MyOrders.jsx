
import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders/my");
        setOrders(response.data);
      } catch (err) {
        setError("Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p className="p-6">Loading orders...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        My Orders
      </h1>

      <button
        onClick={() => navigate("/orders/create")}
        className="mb-6 rounded-lg bg-slate-900 px-5 py-3 text-white"
      >
        + Create Order
      </button>

      {orders.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <h2 className="text-lg font-semibold text-slate-800">
            No orders found
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Your orders will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h2 className="font-semibold text-slate-800">
                Order #{order.id}
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Total: ₹{order.totalAmount}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Date:{" "}
                {order.createdAt
                  ? new Date(order.createdAt).toLocaleDateString()
                  : "N/A"}
              </p>

              <div className="mt-4 border-t border-slate-200 pt-3">
                <h3 className="mb-2 font-semibold text-slate-700">
                  Products
                </h3>

                {order.items?.length > 0 ? (
                  order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap justify-between gap-2 py-2 text-sm text-slate-600"
                    >
                      <span>
                        {item.productName}
                      </span>

                      <span>
                        Item ID: {item.id} | Qty: {item.quantity} | ₹{item.unitPrice}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    No product details available.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
