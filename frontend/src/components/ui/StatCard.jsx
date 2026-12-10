function StatCard({ title, value, unit, description }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>

      <div className="flex items-baseline gap-2 mt-3">
        <h2 className="text-3xl font-bold text-gray-900">{value}</h2>

        <span className="text-sm text-gray-500">{unit}</span>
      </div>

      <p className="text-xs text-gray-400 mt-2">{description}</p>
    </div>
  );
}

export default StatCard;
