function Select({
  label,
  options = [],
  value,
  defaultValue,
  onChange,
  name,
  required = false,
  placeholder = "Select an option",
}) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="px-1 text-sm font-medium">{label}</label>
      <select
        name={name}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        required={required}
        className="border rounded-lg px-3 py-2 text-gray-800 bg-white outline-none focus:ring-2 focus:ring-green-700"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
