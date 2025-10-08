import React, { useState, useEffect } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { Search } from "lucide-react";

export default function SearchBox({ onSearch, search }: { search: string; onSearch: (search: string) => void }) {
  const [input, setInput] = useState(search);
  const debounced = useDebounce(input, {
    delay: 700,
    triggerOnMount: false,
    ignoreEmpty: true,
  });

  useEffect(() => {
    if (input.trim() !== search.trim()) onSearch(input.trim());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 w-5 h-5" />
      <input
        type="text"
        placeholder="Search sessions..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="text-black w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
  );
}
