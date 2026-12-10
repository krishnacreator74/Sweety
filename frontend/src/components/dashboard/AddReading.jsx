import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";

const slots = [
  "Morning fasting",
  "After breakfast",
  "After lunch",
  "After dinner",
];

function AddReading({ onSubmit, onCancel, reading }) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold">
        {reading ? "Edit Reading" : "Add Glucose Reading"}
      </h2>

      <Input
        label="Reading Date"
        type="date"
        name="reading_date"
        defaultValue={reading?.reading_date?.slice(0, 10) || ""}
        required
      />

      <Select
        label="Reading Slot"
        name="slot"
        options={slots}
        defaultValue={reading?.slot || ""}
        required
      />

      <Input
        label="Glucose Level (mg/dL)"
        type="number"
        name="glucose_level"
        placeholder="e.g. 110"
        defaultValue={reading?.glucose_level ?? ""}
        required
      />

      <div className="flex gap-3 justify-end">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {reading ? "Update Reading" : "Save Reading"}
        </Button>
      </div>
    </form>
  );
}

export default AddReading;
