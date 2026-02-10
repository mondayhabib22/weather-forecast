import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = () => {
    onSearch(searchInput);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="m-4 flex flex-col sm:flex-row items-center gap-4 w-full">
      <div className="bg-[hsl(243,27%,20%)] p-2 rounded-lg flex items-center w-full sm:w-80">
        <img src="/assets/images/icon-search.svg" alt="search" />
        <input
          type="search"
          placeholder="Search for a place..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyPress={handleKeyPress}
          className="bg-transparent text-white px-4 py-2 flex-1 outline-none"
        />
      </div>
      <button
        onClick={handleSearch}
        className="bg-[hsl(233,67%,56%)] text-white px-4 py-2 rounded-lg w-full sm:w-auto"
      >
        Search
      </button>
    </div>
  );
}
