import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { businessApi } from "../api/client";

const BusinessesPage = () => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        setLoading(true);
        const data = await businessApi.listMyBusinesses();
        setBusinesses(data.businesses || []);
      } catch (err) {
        setError(err.message || "Failed to load businesses.");
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, []);

  if (loading) {
    return <div className="p-6 text-gray-600">Loading your businesses...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Businesses</h1>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded bg-red-50 text-red-700 border border-red-200">
          {error}
        </div>
      )}

      {businesses.length === 0 ? (
        <div className="p-8 text-center border rounded-lg bg-gray-50 text-gray-600">
          No businesses found for your account.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {businesses.map((business) => (
            <button
              key={business._id}
              type="button"
              onClick={() => navigate(`/businesses/${business._id}/services`)}
              className="text-left p-5 border rounded-lg bg-white hover:shadow-md transition cursor-pointer"
            >
              <h2 className="text-lg font-semibold text-gray-900">
                {business.businessName}
              </h2>
              <p className="text-sm text-indigo-600 mt-1">{business.category}</p>
              {business.businessDescription && (
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                  {business.businessDescription}
                </p>
              )}
              <span className="inline-block mt-4 text-xs font-medium text-gray-500">
                Click to manage services →
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default BusinessesPage;
