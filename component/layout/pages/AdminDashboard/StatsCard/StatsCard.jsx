export default function StatsCard({ label, value, icon: Icon }) {
  return (
    <div className="bg-[#050505] border border-neutral-800 p-4 sm:p-5 flex flex-col gap-2 sm:gap-3">
      <Icon size={16} className="text-pink-400" />
      <p className="text-2xl sm:text-3xl font-light text-white">{value}</p>
      <p className="text-[10px] sm:text-xs text-neutral-500 uppercase tracking-widest leading-tight">{label}</p>
    </div>
  );
}
