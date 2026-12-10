import StatCard from "../ui/StatCard";

function StatsGrid({ stats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Minimum"
        value={stats.min ?? "--"}
        unit="mg/dL"
        description="Lowest reading"
      />
      <StatCard
        title="Maximum"
        value={stats.max ?? "--"}
        unit="mg/dL"
        description="Highest reading"
      />
      <StatCard
        title="Average"
        value={stats.average ?? "--"}
        unit="mg/dL"
        description="Average glucose"
      />
      <StatCard
        title="Total Readings"
        value={stats.count ?? 0}
        unit="readings"
        description="Recorded readings"
      />
    </div>
  );
}

export default StatsGrid;
