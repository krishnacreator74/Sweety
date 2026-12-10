function ReadingsTable({ readings = [], onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Recent Readings</h2>

      {readings.length === 0 ? (
        <p className="text-center text-gray-500 py-6">
          No readings recorded yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-gray-500 border-b">
              <tr>
                <th className="py-3">Date</th>
                <th>Slot</th>
                <th>Glucose</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {readings.map((reading) => (
                <tr key={reading.id} className="border-b last:border-0">
                  <td className="py-3">{reading.reading_date?.slice(0, 10)}</td>
                  <td>{reading.slot}</td>
                  <td>{reading.glucose_level} mg/dL</td>
                  <td className="text-right space-x-3">
                    <button
                      onClick={() => onEdit(reading)}
                      className="text-green-700 font-medium"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(reading.id)}
                      className="text-red-600 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ReadingsTable;
