const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="w-full md:w-1/2">
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-600"
      />
    </div>
  );
};

export default SearchBar;