import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";

const slots = [
  "Morning fasting",
  "After breakfast",
  "After lunch",
  "After dinner",
];

function AddReading({ onSubmit, onCancel }) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold">Add Glucose Reading</h2>

      <Input label="Reading Date" type="date" name="reading_date" />

      <Select label="Reading Slot" options={slots} />

      <Input
        label="Glucose Level (mg/dL)"
        type="number"
        placeholder="e.g. 110"
        name="glucose_level"
      />

      <div className="flex gap-3 justify-end">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>

        <Button type="submit">Save Reading</Button>
      </div>
    </form>
  );
}

export default AddReading;
