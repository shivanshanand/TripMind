import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await axiosInstance.get("/trips");
        setTrips(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTrips();
  }, []);

  return (
    <div className="space-y-10">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-cyan-950/20 sm:p-10"
      >
        <img
          src="https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=80"
          alt="Singapore skyline"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />

        <div className="relative max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            Your AI travel command center
          </p>

          <h1 className="mb-4 text-4xl font-black leading-tight sm:text-5xl">
            Welcome back, <span className="text-cyan-200">{user?.name}</span>
          </h1>

          <p className="mb-8 text-lg leading-relaxed text-slate-200">
            Upload bookings, generate polished itineraries, and share every plan
            with one clean link.
          </p>

          <button
            onClick={() => navigate("/upload")}
            className="rounded-2xl bg-gradient-to-r from-cyan-300 to-amber-300 px-7 py-4 font-black text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5"
          >
            Upload Document
          </button>
        </div>
      </motion.section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black">Recent Itineraries</h2>
            <p className="mt-2 text-slate-400">
              Your generated and draft travel plans.
            </p>
          </div>
        </div>

        {trips.length === 0 ? (
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 text-center">
            <h3 className="mb-2 text-2xl font-bold">No trips yet</h3>
            <p className="mb-6 text-slate-400">
              Upload your first booking document to create an AI itinerary.
            </p>
            <button
              onClick={() => navigate("/upload")}
              className="rounded-2xl bg-white px-5 py-3 font-bold text-slate-950"
            >
              Start Planning
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {trips.map((trip, index) => (
              <motion.div
                key={trip._id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-[1.5rem] border border-white/10 bg-slate-900/90 p-5 transition hover:-translate-y-1 hover:border-cyan-300/40"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-400">Destination</p>
                    <h3 className="mt-1 text-2xl font-bold">
                      {trip.structuredData?.arrival_city || "Unknown"}
                    </h3>
                  </div>

                  <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-sm font-semibold capitalize text-cyan-100">
                    {trip.status}
                  </span>
                </div>

                <p className="mb-5 text-sm text-slate-400">
                  From {trip.structuredData?.departure_city || "Unknown"} on{" "}
                  {trip.structuredData?.departure_date || "date missing"}
                </p>

                <div className="flex flex-wrap gap-3">
                  {trip.status === "completed" && (
                    <button
                      onClick={() => navigate(`/share/${trip.shareId}`)}
                      className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-950"
                    >
                      View Share Page
                    </button>
                  )}

                  <button
                    onClick={() => navigate("/upload")}
                    className="rounded-xl border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200"
                  >
                    New Plan
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default DashboardPage;
