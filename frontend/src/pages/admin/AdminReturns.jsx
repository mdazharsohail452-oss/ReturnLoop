
import { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminReturns() {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const fetchReturns = async () => {
    try {
      setError("");
      const response = await api.get("/returns/admin/all");
      setReturns(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError("Unable to load return requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReturns();
  }, []);

  const handleAction = async (id, action) => {
    try {
      setProcessingId(id);
      setError("");

      if (action === "approve") {
        await api.put(`/returns/admin/${id}/approve`);
      } else if (action === "reject") {
        await api.put(`/returns/admin/${id}/reject`);
      } else if (action === "received") {
        await api.put(`/returns/admin/${id}/received`);
      } else if (action === "refund") {
        await api.post(`/returns/admin/${id}/refund`);
      }

      await fetchReturns();
    } catch (err) {
      setError(
        err.response?.data?.message || "Action failed. Please try again."
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900">
          Return Management
        </h1>

        <p className="text-slate-500 mt-2">
          Review and manage customer return requests.
        </p>

        {error && (
          <p className="mt-5 text-sm text-red-600">{error}</p>
        )}

        <div className="mt-8 bg-white border rounded-xl overflow-x-auto">
          {loading ? (
            <p className="p-6 text-slate-500">Loading requests...</p>
          ) : returns.length === 0 ? (
            <p className="p-6 text-slate-500">
              No return requests found.
            </p>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="p-4">Return ID</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Reason</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {returns.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-4 font-medium">#{item.id}</td>
                    <td className="p-4">{item.quantity}</td>
                    <td className="p-4">
                      {item.reason?.replaceAll("_", " ") || "—"}
                    </td>
                    <td className="p-4 font-medium text-green-700">
                      {item.status}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-2">
                        {item.status === "RETURN_REQUESTED" && (
                          <>
                            <button
                              disabled={processingId === item.id}
                              onClick={() => handleAction(item.id, "approve")}
                              className="bg-green-600 text-white px-3 py-2 rounded-lg disabled:opacity-50"
                            >
                              Approve
                            </button>

                            <button
                              disabled={processingId === item.id}
                              onClick={() => handleAction(item.id, "reject")}
                              className="bg-red-600 text-white px-3 py-2 rounded-lg disabled:opacity-50"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {item.status === "APPROVED" && (
                          <button
                            disabled={processingId === item.id}
                            onClick={() => handleAction(item.id, "received")}
                            className="bg-slate-800 text-white px-3 py-2 rounded-lg disabled:opacity-50"
                          >
                            Mark Received
                          </button>
                        )}

                        {item.status === "ITEM_RECEIVED" && (
                          <button
                            disabled={processingId === item.id}
                            onClick={() => handleAction(item.id, "refund")}
                            className="bg-green-600 text-white px-3 py-2 rounded-lg disabled:opacity-50"
                          >
                            Process Refund
                          </button>
                        )}

                        {["REFUND_PROCESSED", "COMPLETED", "REJECTED"].includes(item.status) && (
                          <span className="text-slate-500">
                            No action required
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
