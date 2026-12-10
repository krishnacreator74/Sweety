const slots = [
  "Morning fasting",
  "After breakfast",
  "After lunch",
  "After dinner",
];

function ReportReadingsTable({ readings = [] }) {
  const grouped = Object.values(
    readings.reduce((groups, reading) => {
      const date = reading.reading_date;

      if (!groups[date]) {
        groups[date] = { date };
      }

      groups[date][reading.slot] = reading.glucose_level;

      return groups;
    }, {}),
  ).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <h2 className="font-semibold text-gray-900">Reading History</h2>
        <p className="text-xs text-gray-500 mt-1">
          Glucose measurements grouped by date and reading slot.
        </p>
      </div>

      {grouped.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          No readings available for this period.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">Date</th>
                {slots.map((slot) => (
                  <th key={slot} className="px-5 py-3 font-medium">
                    {slot}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {grouped.map((day) => (
                <tr key={day.date} className="border-t border-gray-100">
                  <td className="px-5 py-4 font-medium text-gray-800">
                    {day.date}
                  </td>

                  {slots.map((slot) => (
                    <td key={slot} className="px-5 py-4 text-gray-600">
                      {day[slot] != null ? `${day[slot]} mg/dL` : "--"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ReportReadingsTable;
