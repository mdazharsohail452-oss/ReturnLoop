
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function MyReturns() {
  const navigate = useNavigate();

  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReturns = async () => {
      try {
        const response = await api.get("/returns/my");
        setReturns(response.data);
      } catch (err) {
        setError("Failed to load return requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchReturns();
  }, []);

  const statusStyle = (status) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-700";

      case "REJECTED":
        return "bg-red-100 text-red-700";

      case "APPROVED":
        return "bg-blue-100 text-blue-700";

      case "ITEM_RECEIVED":
        return "bg-indigo-100 text-indigo-700";

      case "REFUND_PROCESSED":
        return "bg-green-100 text-green-700";

      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  if (loading) {
    return <p className="p-6">Loading returns...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            My Returns
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Track and manage your return requests.
          </p>
        </div>

        <button
          onClick={() => navigate("/returns/create")}
          className="rounded-lg bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-700"
        >
          + Create Return
        </button>
      </div>

      {returns.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <h2 className="text-lg font-semibold text-slate-800">
            No return requests yet
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Your return requests will appear here.
          </p>

          <button
            onClick={() => navigate("/returns/create")}
            className="mt-5 rounded-lg bg-slate-900 px-5 py-2 text-white"
          >
            Create Your First Return
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {returns.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-semibold text-slate-800">
                  Return #{item.returnId}
                </h2>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(item.status)}`}
                >
                  {item.status?.replaceAll("_", " ")}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p>
                  <span className="font-medium">Quantity:</span>{" "}
                  {item.quantity}
                </p>

                <p>
                  <span className="font-medium">Reason:</span>{" "}
                  {item.reason?.replaceAll("_", " ")}
                </p>

                <p>
                  <span className="font-medium">Description:</span>{" "}
                  {item.description || "No description provided"}
                </p>

                <p className="text-slate-500">
                  <span className="font-medium">Requested:</span>{" "}
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyReturns;
