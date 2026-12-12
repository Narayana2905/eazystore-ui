function DropDown({ label, options, value, handleSort }) {
  
  return (
    <div className="flex items-center gap-3 pl-4">
      <label className="text-lg font-semibold text-primary">{label}</label>
      <select
        className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        value={value}
        onChange={(event) => handleSort(event.target.value)}
      >
        {options.map((option, index) => (
          <option
            key={index}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default DropDown;
