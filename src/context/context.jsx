import { createContext, useState } from "react";

export const ContextProvider = createContext();

export default function ContextWrapper({ children }) {
  const [selectedLocation, setSelectedLocation] = useState("Sunderland");
  const [selectedLesson, setSelectedLesson] = useState("Manual");
  const [navOpen, setNavOpen] = useState(false);

  return (
    <ContextProvider.Provider
      value={{
        selectedLocation,
        setSelectedLocation,
        selectedLesson,
        setSelectedLesson,
        navOpen,
        setNavOpen,
      }}
    >
      {children}
    </ContextProvider.Provider>
  );
}
