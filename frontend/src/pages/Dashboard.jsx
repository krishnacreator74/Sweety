import { useEffect, useState } from "react";
import api from "../api/axios";

import StatsGrid from "../components/dashboard/StatsGrid";
import GlucoseChart from "../components/dashboard/GlucoseChart";
import ReadingsTable from "../components/dashboard/ReadingsTable";
import AddReading from "../components/dashboard/AddReading";
import Button from "../components/ui/Button";

function Dashboard() {
  const [readings, setReadings] = useState([]);
  const [stats, setStats] = useState({
    min: null,
    max: null,
    average: null,
    count: 0,
  });

  const [showForm, setShowForm] = useState(false);
  const [editingReading, setEditingReading] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function fetchDashboard() {
    try {
      setError("");

      const [readingResponse, reportResponse] = await Promise.all([
        api.get("/reading"),
        api.get("/reading/reports/daily"),
      ]);

      setReadings(readingResponse.data.readings || readingResponse.data);
      setStats(reportResponse.data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load dashboard.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data = {
      reading_date: formData.get("reading_date"),
      slot: formData.get("slot"),
      glucose_level: Number(formData.get("glucose_level")),
    };

    try {
      if (editingReading) {
        await api.put(`/reading/${editingReading.id}`, data);
      } else {
        await api.post("/reading", data);
      }

      setShowForm(false);
      setEditingReading(null);
      await fetchDashboard();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save reading.");
    }
  }

  function handleEdit(reading) {
    setEditingReading(reading);
    setShowForm(true);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this reading?")) return;

    try {
      await api.delete(`/reading/${id}`);
      await fetchDashboard();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete reading.");
    }
  }

  function handleCancel() {
    setShowForm(false);
    setEditingReading(null);
  }

  if (loading) {
    return <p className="text-gray-500">Loading dashboard...</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Track and manage your glucose readings.
          </p>
        </div>

        {!showForm && (
          <Button
            onClick={() => {
              setEditingReading(null);
              setShowForm(true);
            }}
          >
            Add Reading
          </Button>
        )}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {showForm && (
        <AddReading
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          reading={editingReading}
        />
      )}

      <StatsGrid stats={stats} />

      <GlucoseChart readings={readings.slice(0, 7)} />

      <ReadingsTable
        readings={readings}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Dashboard;
