function SearchBar({ search, setSearch, onSearch }) {
    return (
        <form className="search-box" onSubmit={onSearch}>
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Enter movie name..."
            />
            <button type="submit">Search</button>
        </form>
    );
}

export default SearchBar;
