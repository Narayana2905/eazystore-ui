function SearchBox({ label, placeholder, value, handleSearch }) {
  
  return (
    <div className="flex items-center gap-3 pl-4 flex-1 font-primary">
      <label className="text-lg font-semibold text-primary">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(event) =>handleSearch(event.target.value, event)}
        className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      />
    </div>
  );
}

export default SearchBox;
