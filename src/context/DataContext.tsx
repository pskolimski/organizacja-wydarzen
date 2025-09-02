import { createContext, useContext, useState, type ReactNode } from "react";

export interface DataContextType {
    events: any;
    setEvents: (events: any) => void;
}

export const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: {
    children: ReactNode
}) {
    const [events, setEvents] = useState([]);

    const getEvents = () => {
        // Fetch events from an API or other source
    };

    const addEvent = (event: any) => {
    }

  return (
    <DataContext.Provider value={{ events, setEvents }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
    const context = useContext(DataContext);

    if (!context) {
        throw new Error("useData must be used within a DataProvider");
    }

    return context;
}