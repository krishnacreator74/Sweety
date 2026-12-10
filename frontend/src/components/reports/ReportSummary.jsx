function ReportSummary({ stats }) {
  const items = [
    { label: "Total readings", value: stats.count, unit: "readings" },
    { label: "Minimum", value: stats.min ?? "--", unit: "mg/dL" },
    { label: "Maximum", value: stats.max ?? "--", unit: "mg/dL" },
    { label: "Average", value: stats.average ?? "--", unit: "mg/dL" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 border border-gray-200 rounded-xl bg-white divide-x divide-y lg:divide-y-0">
      {items.map((item) => (
        <div key={item.label} className="p-4">
          <p className="text-xs text-gray-500">{item.label}</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-xl font-semibold text-gray-900">
              {item.value}
            </span>
            <span className="text-xs text-gray-400">{item.unit}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ReportSummary;
