import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { businessApi, serviceApi } from "../api/client";

const BusinessServicesPage = () => {
  const { businessId } = useParams();
  const [business, setBusiness] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const [businessRes, servicesRes] = await Promise.all([
        businessApi.getById(businessId),
        serviceApi.listByBusiness(businessId),
      ]);
      setBusiness(businessRes.business);
      setServices(servicesRes.services || []);
    } catch (err) {
      setError(err.message || "Failed to load business services.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (businessId) {
      loadData();
    }
  }, [businessId]);

  const handleCreateService = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError("");
      const res = await serviceApi.create({
        businessId,
        name,
        description,
        price: Number(price),
        duration: Number(duration),
      });
      setServices((prev) => [res.service, ...prev]);
      setName("");
      setDescription("");
      setPrice("");
      setDuration("");
    } catch (err) {
      setError(err.message || "Failed to create service.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-gray-600">Loading services...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-6">
        <Link
          to="/businesses"
          className="text-sm text-indigo-600 hover:underline"
        >
          ← Back to My Businesses
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">
          {business?.businessName || "Business"} — Services
        </h1>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded bg-red-50 text-red-700 border border-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleCreateService}
          className="p-5 border rounded-lg bg-white space-y-4 h-fit"
        >
          <h2 className="text-lg font-semibold text-gray-900">
            Create Service
          </h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Service Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Haircut"
              className="w-full px-3 py-2 border rounded-md text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description"
              rows={3}
              className="w-full px-3 py-2 border rounded-md text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price (paise)
              </label>
              <input
                type="number"
                required
                min={0}
                step={1}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="50000"
                className="w-full px-3 py-2 border rounded-md text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duration (min)
              </label>
              <input
                type="number"
                required
                min={1}
                step={1}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="30"
                className="w-full px-3 py-2 border rounded-md text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
          >
            {submitting ? "Creating..." : "Create Service"}
          </button>
        </form>

        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Services ({services.length})
          </h2>

          {services.length === 0 ? (
            <div className="p-6 border rounded-lg bg-gray-50 text-gray-600">
              No services yet for this business. Create one using the form.
            </div>
          ) : (
            services.map((service) => (
              <div
                key={service._id}
                className="p-4 border rounded-lg bg-white flex items-start justify-between"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {service.name}
                  </h3>
                  {service.description && (
                    <p className="text-sm text-gray-600 mt-1">
                      {service.description}
                    </p>
                  )}
                  <div className="text-xs text-gray-500 mt-2 flex gap-4">
                    <span>Duration: {service.duration} min</span>
                    <span>Price: {service.price} paise</span>
                    <span>
                      Status: {service.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default BusinessServicesPage;
