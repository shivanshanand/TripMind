import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import axiosInstance from "../api/axios";
import ItineraryView from "../components/itinerary/ItineraryView";

const SharedTripPage = () => {
  const { shareId } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSharedTrip = async () => {
      try {
        const response = await axiosInstance.get(`/trips/share/${shareId}`);
        setTrip(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Shared trip not found");
      } finally {
        setLoading(false);
      }
    };

    fetchSharedTrip();
  }, [shareId]);

  return (
    <div className="min-h-screen bg-slate-950 px-5 py-6 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="text-2xl font-black">
            TripMind AI
          </Link>
        </header>

        {loading && (
          <div className="rounded-[2rem] border border-white/10 bg-slate-900 p-10 text-center">
            <div className="mx-auto mb-5 h-14 w-14 animate-spin rounded-full border-4 border-cyan-300/20 border-t-cyan-300" />
            <p className="text-lg text-slate-300">
              Loading shared itinerary...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-[2rem] border border-rose-300/20 bg-rose-300/10 p-10 text-center">
            <h1 className="mb-3 text-3xl font-black">Trip unavailable</h1>
            <p className="text-slate-300">{error}</p>
          </div>
        )}

        {!loading && trip?.itinerary && (
          <ItineraryView
            itinerary={trip.itinerary}
            destination={trip.structuredData?.arrival_city}
            shareId={trip.shareId}
          />
        )}
      </div>
    </div>
  );
};

export default SharedTripPage;
