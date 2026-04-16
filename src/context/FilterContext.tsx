import React, { createContext, useContext, useState } from "react";

interface FilterContextValue {
  selectedType: string;
  setSelectedType: (type: string) => void;
}

const FilterContext = createContext<FilterContextValue>({
  selectedType: "all",
  setSelectedType: () => {},
});

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [selectedType, setSelectedType] = useState("all");
  return (
    <FilterContext.Provider value={{ selectedType, setSelectedType }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  return useContext(FilterContext);
}
