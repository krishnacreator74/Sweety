import { useState } from "react";
import StatsGrid from "../components/dashboard/StatsGrid";
import GlucoseChart from "../components/dashboard/GlucoseChart";
import ReadingsTable from "../components/dashboard/ReadingsTable";
import AddReading from "../components/dashboard/AddReading";
import Button from "../components/ui/Button";

function Dashboard() {
  const [showForm, setShowForm] = useState(false);

  const stats = {
    min: 85,
    max: 145,
    average: 112.5,
    count: 4,
  };

  const readings = [
    {
      id: 1,
      reading_date: "2026-12-10",
      slot: "Morning fasting",
      glucose_level: 95,
    },
    {
      id: 2,
      reading_date: "2026-12-10",
      slot: "After breakfast",
      glucose_level: 125,
    },
    {
      id: 3,
      reading_date: "2026-12-10",
      slot: "After lunch",
      glucose_level: 145,
    },
    {
      id: 4,
      reading_date: "2026-12-10",
      slot: "After dinner",
      glucose_level: 85,
    },
  ];

  function handleSubmit(e) {
    e.preventDefault();
    setShowForm(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">
            Here's your glucose overview for today.
          </p>
        </div>

        <Button onClick={() => setShowForm(true)}>+ Add Reading</Button>
      </div>

      {showForm && (
        <AddReading
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      <StatsGrid stats={stats} />
      <GlucoseChart readings={readings} />
      <ReadingsTable readings={readings} />
    </div>
  );
}

export default Dashboard;
