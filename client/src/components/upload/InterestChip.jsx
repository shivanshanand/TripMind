const InterestChip = ({ label, selected, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        rounded-2xl border px-5 py-3 transition hover:-translate-y-0.5
        ${
          selected
            ? "border-cyan-300 bg-cyan-300 text-slate-950"
            : "border-white/10 bg-slate-800/80 hover:border-cyan-300/50"
        }
      `}
    >
      {label}
    </button>
  );
};

export default InterestChip;
