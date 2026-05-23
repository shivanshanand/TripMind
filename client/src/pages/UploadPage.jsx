import { useEffect, useRef, useState } from "react";

import axiosInstance from "../api/axios";

import UploadDropzone from "../components/upload/UploadDropzone";

import DetectedJourneyCard from "../components/upload/DetectedJourneyCard";

import TripPreferences from "../components/upload/TripPreferences";
import ItineraryView from "../components/itinerary/ItineraryView";

const UploadPage = () => {
  const [loading, setLoading] = useState(false);

  const [tripData, setTripData] = useState(null);

  const [generating, setGenerating] = useState(false);

  const [generatedTrip, setGeneratedTrip] = useState(null);

  const itineraryRef = useRef(null);

  const [preferences, setPreferences] = useState({
    duration: "",
    budget: "",
    interests: [],
    stayArea: "",
    travelStyle: "",
  });

  const handleFileUpload = async (file) => {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("document", file);

      const response = await axiosInstance.post("/upload", formData);

      setTripData(response.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (generatedTrip && itineraryRef.current) {
      itineraryRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [generatedTrip]);

  const handleGenerate = async (mode = "") => {
    try {
      setGenerating(true);

      const tripId = tripData.trip._id;

      const response = await axiosInstance.post(`/trips/${tripId}/generate`, {
        ...preferences,
        travelStyle: mode || preferences.travelStyle,
      });

      // console.log(response.data);
      setGeneratedTrip(response.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 px-6 py-10 shadow-2xl shadow-cyan-950/20 sm:px-10 lg:px-14">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury coastal travel"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-cyan-950/30" />

        <div className="relative max-w-3xl">
          <p className="mb-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            AI travel concierge
          </p>

          <h1 className="mb-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Turn bookings into a polished travel plan.
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-slate-200">
            Upload tickets, hotel bookings, or travel PDFs. TripMind extracts
            the details, understands your style, and builds a shareable
            itinerary.
          </p>
        </div>
      </section>

      <UploadDropzone onDrop={handleFileUpload} loading={loading} />

      {!tripData && !loading && (
        <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-3">
          {[
            ["01", "Upload", "Drop your PDF, JPG, or PNG travel document."],
            ["02", "Personalize", "Choose your budget, pace, and interests."],
            ["03", "Share", "Copy a public itinerary link in one click."],
          ].map(([step, title, copy]) => (
            <div key={step} className="rounded-2xl bg-slate-900/80 p-5">
              <p className="mb-4 text-sm font-bold text-amber-300">{step}</p>
              <h3 className="mb-2 text-xl font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{copy}</p>
            </div>
          ))}
        </div>
      )}

      {tripData && (
        <>
          <DetectedJourneyCard structuredData={tripData.trip.structuredData} />

          <TripPreferences
            preferences={preferences}
            setPreferences={setPreferences}
          />

          <div className="mt-10">
            <button
              onClick={() => handleGenerate()}
              disabled={generating}
              className="rounded-2xl bg-gradient-to-r from-cyan-500 to-amber-400 px-8 py-4 text-lg font-bold text-slate-950 shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {generating ? "Designing your trip..." : "Generate AI Itinerary"}
            </button>
          </div>

          {generating && <AiGenerationLoader />}

          {generatedTrip && (
            <div ref={itineraryRef}>
              <ItineraryView
                itinerary={generatedTrip.itinerary}
                destination={generatedTrip.structuredData.arrival_city}
                shareId={generatedTrip.shareId}
                generating={generating}
                onRegenerate={handleGenerate}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

const loaderSteps = [
  "Analyzing local hotspots...",
  "Planning nightlife experiences...",
  "Finding hidden gems...",
  "Optimizing your travel flow...",
  "Balancing budget, comfort, and timing...",
];

const AiGenerationLoader = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((step) => (step + 1) % loaderSteps.length);
    }, 1300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-8 overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-6">
      <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full w-2/3 animate-[pulse_1.4s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-cyan-300 via-amber-300 to-rose-300" />
      </div>

      <p className="text-lg font-semibold text-cyan-100">
        {loaderSteps[activeStep]}
      </p>

      <p className="mt-2 text-sm text-slate-400">
        Your AI concierge is arranging a day-wise plan with places, food, and
        practical travel tips.
      </p>
    </div>
  );
};

export default UploadPage;
