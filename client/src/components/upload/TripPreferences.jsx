import InterestChip from "./InterestChip";

const interestsList = [
  "Food",
  "Nightlife",
  "Nature",
  "Adventure",
  "Romantic",
  "Shopping",
  "Culture",
  "Photography",
  "Hidden Gems",
  "Wildlife",
];

const TripPreferences = ({ preferences, setPreferences }) => {
  const toggleInterest = (interest) => {
    const exists = preferences.interests.includes(interest);

    if (exists) {
      setPreferences({
        ...preferences,

        interests: preferences.interests.filter((item) => item !== interest),
      });
    } else {
      setPreferences({
        ...preferences,

        interests: [...preferences.interests, interest],
      });
    }
  };

  return (
    <div className="mt-10 rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20 sm:p-8">
      <h2 className="mb-2 text-3xl font-bold">Personalize Your Trip</h2>

      <p className="mb-10 text-slate-400">
        Help AI create a better itinerary for you.
      </p>

      <div className="space-y-10">
        <div>
          <label className="block mb-4 text-lg font-medium">
            How long is your trip?
          </label>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {["1-2 Days", "3-5 Days", "1 Week", "2 Weeks"].map((duration) => (
              <button
                key={duration}
                onClick={() =>
                  setPreferences({
                    ...preferences,
                    duration,
                  })
                }
                className={`
                    rounded-2xl border py-4 transition hover:-translate-y-0.5
                    ${
                      preferences.duration === duration
                        ? "border-cyan-300 bg-cyan-300 text-slate-950"
                        : "border-white/10 bg-slate-800/80"
                    }
                  `}
              >
                {duration}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block mb-4 text-lg font-medium">Budget Style</label>

          <div className="flex gap-4 flex-wrap">
            {["Budget", "Mid-Range", "Luxury"].map((budget) => (
              <button
                key={budget}
                onClick={() =>
                  setPreferences({
                    ...preferences,
                    budget,
                  })
                }
                className={`
                    rounded-2xl border px-6 py-4 transition hover:-translate-y-0.5
                    ${
                      preferences.budget === budget
                        ? "border-amber-300 bg-amber-300 text-slate-950"
                        : "border-white/10 bg-slate-800/80"
                    }
                  `}
              >
                {budget}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block mb-4 text-lg font-medium">Interests</label>

          <div className="flex flex-wrap gap-4">
            {interestsList.map((interest) => (
              <InterestChip
                key={interest}
                label={interest}
                selected={preferences.interests.includes(interest)}
                onClick={() => toggleInterest(interest)}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="block mb-3 text-lg font-medium">Staying Area</label>

          <input
            type="text"
            placeholder="Example: Marina Bay"
            value={preferences.stayArea}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                stayArea: e.target.value,
              })
            }
            className="w-full rounded-2xl border border-white/10 bg-slate-800/80 px-5 py-4 outline-none transition focus:border-cyan-300"
          />
        </div>
      </div>
    </div>
  );
};

export default TripPreferences;
