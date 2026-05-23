import DayCard from "./DayCard";

const getDestinationImage = (destination) =>
  `https://source.unsplash.com/1600x900/?${encodeURIComponent(
    destination || "luxury travel",
  )},travel`;

const ItineraryView = ({
  itinerary,
  destination,
  shareId,
  onRegenerate,
  generating = false,
}) => {
  const shareUrl = shareId ? `${window.location.origin}/share/${shareId}` : "";

  const handleShare = async () => {
    if (!shareUrl) return;

    await navigator.clipboard.writeText(shareUrl);
    alert("Share link copied");
  };

  const handleExport = () => {
    window.print();
  };

  return (
    <div className="mt-16 print-area">
      <div className="relative mb-12 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-cyan-950/20 sm:p-10">
        <img
          src={getDestinationImage(destination)}
          alt={destination || "Travel destination"}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/20" />

        <div className="relative z-10">
          <p className="mb-4 font-semibold text-amber-300">
            AI Generated Journey
          </p>

          <h1 className="mb-6 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            {itinerary.title}
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            {itinerary.summary}
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/75 px-5 py-4">
              {destination || "Destination"}
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/75 px-5 py-4">
              {itinerary.estimated_budget}
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/75 px-5 py-4 text-slate-200">
              {itinerary.days?.length || 0} day plans
            </div>
          </div>

          <div className="no-print mt-8 flex flex-wrap gap-3">
            {shareId && (
              <button
                onClick={handleShare}
                className="rounded-2xl bg-white px-5 py-3 font-bold text-slate-950 transition hover:-translate-y-0.5"
              >
                Copy Share Link
              </button>
            )}

            <button
              onClick={handleExport}
              className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/15"
            >
              Download Itinerary PDF
            </button>

            {onRegenerate && (
              <button
                onClick={() => onRegenerate("more adventurous")}
                disabled={generating}
                className="rounded-2xl border border-amber-300/30 bg-amber-300/10 px-5 py-3 font-semibold text-amber-100 transition hover:bg-amber-300/15 disabled:opacity-60"
              >
                Try Different Plan
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="mb-8 text-3xl font-black sm:text-4xl">
            Day-wise Plan
          </h2>

          {itinerary.days.map((day, index) => (
            <DayCard key={day.day} day={day} index={index} />
          ))}
        </div>

        <div className="space-y-8">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-6">
            <h3 className="mb-5 text-2xl font-bold">Must Visit</h3>

            <div className="space-y-3">
              {itinerary.must_visit_places.map((place, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-slate-800/80 px-4 py-3"
                >
                  {place}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-6">
            <h3 className="mb-5 text-2xl font-bold">Local Food</h3>

            <div className="flex flex-wrap gap-3">
              {itinerary.best_local_foods.map((food, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-cyan-300/10 px-4 py-2 text-cyan-100"
                >
                  {food}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-6">
            <h3 className="mb-5 text-2xl font-bold">Travel Tips</h3>

            <div className="space-y-4">
              {itinerary.travel_tips.map((tip, index) => (
                <div key={index} className="flex gap-3">
                  <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-300" />

                  <p className="text-slate-300">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryView;
