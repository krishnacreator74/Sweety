function Input({ label, type = "text", placeholder, value, onChange }) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="px-1 text-sm font-medium">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="border rounded-lg px-3 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-green-700"
      />
    </div>
  );
}

export default Input;
