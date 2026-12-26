
import { useEffect, useState } from "react";
import { Wallet, RefreshCw, Calendar, Receipt } from "lucide-react";
import api from "../../services/api";

export default function Refunds() {
  const [refunds, setRefunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRefunds = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/refunds/my");

        setRefunds(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load refunds."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRefunds();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const totalRefund = refunds.reduce(
    (total, refund) =>
      refund.status === "SUCCESS"
        ? total + Number(refund.amount || 0)
        : total,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            My Refunds
          </h1>
          <p className="text-slate-500 mt-2">
            View your refund transactions and payment details.
          </p>
        </header>

        {/* Total Refund */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-green-50 text-green-700 p-3 rounded-lg">
              <Wallet size={24} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Total Successful Refunds
              </p>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">
                ₹{totalRefund.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h2>
            </div>
          </div>
        </section>

        {/* Refund List */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm">

          <div className="p-5 sm:p-6 border-b border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900">
              Refund History
            </h2>
          </div>

          {loading ? (
            <p className="p-6 text-slate-500">
              Loading refunds...
            </p>
          ) : error ? (
            <p className="p-6 text-red-600">
              {error}
            </p>
          ) : refunds.length === 0 ? (
            <div className="p-8 text-center">
              <Wallet size={36} className="mx-auto text-slate-300" />
              <p className="mt-3 font-medium text-slate-700">
                No refunds found
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Your processed refunds will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {refunds.map((refund) => (
                <div
                  key={refund.refundId}
                  className="p-5 sm:p-6 hover:bg-slate-50 transition"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">

                    <div>
                      <p className="font-semibold text-slate-900">
                        Refund #{refund.refundId}
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        Return #{refund.returnId}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-xl font-bold text-slate-900">
                        ₹{Number(refund.amount).toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>

                      <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700">
                        {refund.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div className="flex items-start gap-2">
                      <Receipt size={17} className="text-slate-400 mt-1" />
                      <div>
                        <p className="text-xs text-slate-500">
                          Transaction Reference
                        </p>
                        <p className="text-sm font-medium text-slate-700 break-all">
                          {refund.transactionReference || "Not available"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Calendar size={17} className="text-slate-400 mt-1" />
                      <div>
                        <p className="text-xs text-slate-500">
                          Processed At
                        </p>
                        <p className="text-sm font-medium text-slate-700">
                          {formatDate(refund.processedAt)}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
