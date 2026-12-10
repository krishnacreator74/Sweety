import { useEffect, useState } from "react";
import api from "../api/axios";

import ReportSelector from "../components/reports/ReportSelector";
import Input from "../components/ui/Input";

function Reports() {
  const [period, setPeriod] = useState("Daily");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));

  const [report, setReport] = useState({
    readings: [],
    stats: { min: null, max: null, average: null, count: 0 },
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchReport() {
    try {
      setLoading(true);
      setError("");

      let endpoint = "/reading/reports/daily";

      if (period === "Month-to-date") {
        endpoint = "/reading/reports/month-to-date";
      } else if (period === "Previous month") {
        endpoint = "/reading/reports/previous-month";
      }

      const response = await api.get(endpoint, {
        params: period === "Daily" ? { date } : {},
      });

      setReport(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load report.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchReport();
  }, [period, date]);

  const stats = [
    { label: "Minimum", value: report.stats.min ?? "--" },
    { label: "Maximum", value: report.stats.max ?? "--" },
    { label: "Average", value: report.stats.average ?? "--" },
    { label: "Total Readings", value: report.stats.count ?? 0 },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-500 mt-1">
          Review your glucose history and statistics.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col sm:flex-row gap-5 sm:items-end justify-between">
        <ReportSelector value={period} onChange={setPeriod} />

        {period === "Daily" && (
          <div className="w-full sm:w-64">
            <Input
              label="Select Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="text-gray-500">Loading report...</p>
      ) : (
        <>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-200">
              <h2 className="text-lg font-semibold">Period Summary</h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-100">
              {stats.map((stat) => (
                <div key={stat.label} className="p-5">
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {stat.value}
                    {stat.label !== "Total Readings" && stat.value !== "--"
                      ? " mg/dL"
                      : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h2 className="text-lg font-semibold mb-5">Reading History</h2>

            {report.readings.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No readings found for this period.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-gray-500 border-b">
                    <tr>
                      <th className="py-3">Date</th>
                      <th>Slot</th>
                      <th>Glucose Level</th>
                    </tr>
                  </thead>

                  <tbody>
                    {report.readings.map((reading) => (
                      <tr key={reading.id} className="border-b last:border-0">
                        <td className="py-3">{reading.reading_date}</td>
                        <td>{reading.slot}</td>
                        <td className="font-medium">
                          {reading.glucose_level} mg/dL
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Reports;
