import { useState } from "react";
import ReportSelector from "../components/dashboard/ReportSelector";
import Input from "../components/ui/Input";

function Reports() {
  const [period, setPeriod] = useState("Daily");

  const stats = [
    { label: "Total Readings", value: "24", unit: "readings" },
    { label: "Minimum", value: "78", unit: "mg/dL" },
    { label: "Maximum", value: "156", unit: "mg/dL" },
    { label: "Average", value: "112.5", unit: "mg/dL" },
  ];

  const readings = [
    {
      date: "Dec 10, 2026",
      fasting: 95,
      breakfast: 125,
      lunch: 145,
      dinner: 85,
    },
    {
      date: "Dec 09, 2026",
      fasting: 102,
      breakfast: 118,
      lunch: 130,
      dinner: 92,
    },
    {
      date: "Dec 08, 2026",
      fasting: 90,
      breakfast: 110,
      lunch: 120,
      dinner: 98,
    },
    {
      date: "Dec 07, 2026",
      fasting: 88,
      breakfast: 115,
      lunch: 135,
      dinner: 100,
    },
    {
      date: "Dec 06, 2026",
      fasting: 96,
      breakfast: 122,
      lunch: 128,
      dinner: 94,
    },
  ];

  return (
    <div className="flex flex-col gap-7">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Glucose Reports</h1>
        <p className="text-sm text-gray-500 mt-1">
          Review and analyze your glucose history.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <h2 className="font-semibold text-gray-800 mb-4">Reporting Period</h2>

        <div className="flex flex-col sm:flex-row sm:items-end gap-4">
          <ReportSelector value={period} onChange={setPeriod} />

          {period === "Daily" && (
            <div className="w-full sm:w-64">
              <Input label="Select Date" type="date" />
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Period Summary
        </h2>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex items-center justify-between px-5 py-4 ${
                index !== stats.length - 1 ? "border-b border-gray-100" : ""
              }`}
            >
              <span className="text-sm text-gray-600">{stat.label}</span>

              <div className="flex items-baseline gap-2">
                <span className="font-semibold text-gray-900">
                  {stat.value}
                </span>
                <span className="text-xs text-gray-400">{stat.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reading History */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Reading History
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Compare readings across different time slots.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Date</th>
                  <th className="px-5 py-4 font-medium">Fasting</th>
                  <th className="px-5 py-4 font-medium">Breakfast</th>
                  <th className="px-5 py-4 font-medium">Lunch</th>
                  <th className="px-5 py-4 font-medium">Dinner</th>
                </tr>
              </thead>

              <tbody>
                {readings.map((reading) => (
                  <tr
                    key={reading.date}
                    className="border-t border-gray-100 hover:bg-green-50/40 transition-colors"
                  >
                    <td className="px-5 py-4 font-medium text-gray-800 whitespace-nowrap">
                      {reading.date}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {reading.fasting ?? "--"}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {reading.breakfast ?? "--"}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {reading.lunch ?? "--"}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {reading.dinner ?? "--"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-400">
            All glucose values are measured in mg/dL.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
