const DetectedJourneyCard = ({ structuredData }) => {
  const items = [
    ["From", structuredData.departure_city || "Unknown"],
    ["To", structuredData.arrival_city || "Unknown"],
    ["Departure", structuredData.departure_date || "Date missing"],
  ];

  return (
    <div className="mt-10 rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 sm:p-8">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 font-black text-cyan-200">
          OK
        </div>

        <div>
          <h2 className="text-3xl font-bold">Journey Detected</h2>

          <p className="text-slate-400">AI extracted your travel route</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {items.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-slate-800/80 p-5">
            <p className="mb-2 text-slate-400">{label}</p>

            <h3 className="text-xl font-semibold sm:text-2xl">{value}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetectedJourneyCard;
