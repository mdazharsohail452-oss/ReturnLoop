
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function CreateReturn() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [orderItemId, setOrderItemId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState("DAMAGED_PRODUCT");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await api.get("/orders/my");

        const allItems = response.data.flatMap((order) =>
          (order.items || []).map((item) => ({
            ...item,
            orderId: order.id,
          }))
        );

        setItems(allItems);
      } catch (err) {
        setError("Failed to load order items.");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSubmitting(true);

      await api.post("/returns", {
        orderItemId: Number(orderItemId),
        quantity: Number(quantity),
        reason,
        description,
      });

      navigate("/returns");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to submit return request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="p-6">Loading order items...</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">
          Create Return Request
        </h1>

        <p className="mb-6 text-sm text-slate-500">
          Select a product from your orders.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-slate-200 bg-white p-6"
        >
          <div>
            <label className="mb-2 block text-sm font-medium">
              Select Product
            </label>

            <select
              value={orderItemId}
              onChange={(e) => setOrderItemId(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 p-3"
            >
              <option value="">Choose a product</option>

              {items.map((item) => (
                <option key={item.id} value={item.id}>
                  Order #{item.orderId} - {item.productName}
                  (Qty: {item.quantity})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Return Quantity
            </label>

            <input
              type="number"
              min="1"
              max={
                items.find((item) => item.id === Number(orderItemId))
                  ?.quantity || 1
              }
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Return Reason
            </label>

            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3"
            >
              <option value="DAMAGED_PRODUCT">Damaged Product</option>
              <option value="WRONG_PRODUCT">Wrong Product</option>
              <option value="SIZE_ISSUE">Size Issue</option>
              <option value="QUALITY_ISSUE">Quality Issue</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain why you want to return this product..."
              rows="4"
              maxLength="1000"
              className="w-full rounded-lg border border-slate-300 p-3"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting || items.length === 0}
            className="w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Return Request"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateReturn;
