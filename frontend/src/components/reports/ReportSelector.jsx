import Select from "../ui/Select";

const reportTypes = ["Daily", "Month-to-date", "Previous month"];

function ReportSelector({ value, onChange }) {
  return (
    <div className="w-full sm:w-64">
      <Select
        label="Report Period"
        options={reportTypes}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default ReportSelector;
