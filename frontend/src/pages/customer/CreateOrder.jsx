
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function CreateOrder() {
  const navigate = useNavigate();

  const [items, setItems] = useState([
    { productName: "", quantity: 1, unitPrice: "" },
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const addItem = () => {
    setItems([
      ...items,
      { productName: "", quantity: 1, unitPrice: "" },
    ]);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const payload = {
        items: items.map((item) => ({
          productName: item.productName.trim(),
          quantity: Number(item.quantity),
          unitPrice: Number(item.unitPrice),
        })),
      };

      await api.post("/orders", payload);

      navigate("/orders");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create order."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">
          Create New Order
        </h1>

        <p className="mb-6 text-sm text-slate-500">
          Add the products you want to order.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-slate-200 bg-white p-6"
        >
          {items.map((item, index) => (
            <div
              key={index}
              className="space-y-3 rounded-lg border border-slate-200 p-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">
                  Product {index + 1}
                </h3>

                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="text-sm text-red-600"
                  >
                    Remove
                  </button>
                )}
              </div>

              <input
                type="text"
                placeholder="Product name"
                value={item.productName}
                onChange={(e) =>
                  handleChange(index, "productName", e.target.value)
                }
                required
                className="w-full rounded-lg border border-slate-300 p-3"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  min="1"
                  placeholder="Quantity"
                  value={item.quantity}
                  onChange={(e) =>
                    handleChange(index, "quantity", e.target.value)
                  }
                  required
                  className="w-full rounded-lg border border-slate-300 p-3"
                />

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Unit price (₹)"
                  value={item.unitPrice}
                  onChange={(e) =>
                    handleChange(index, "unitPrice", e.target.value)
                  }
                  required
                  className="w-full rounded-lg border border-slate-300 p-3"
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addItem}
            className="text-sm font-semibold text-blue-700"
          >
            + Add another product
          </button>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
          >
            {loading ? "Creating Order..." : "Create Order"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateOrder;
