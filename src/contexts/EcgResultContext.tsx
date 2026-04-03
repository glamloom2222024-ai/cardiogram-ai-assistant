import React, { createContext, useContext, useState, ReactNode } from "react";

type Prediction = "HB" | "MI" | "PMI" | "Normal";

export interface EcgResult {
  prediction: Prediction;
  confidence: number;
  timestamp: Date;
}

interface EcgResultContextType {
  lastResult: EcgResult | null;
  setLastResult: (r: EcgResult) => void;
}

const EcgResultContext = createContext<EcgResultContextType>({
  lastResult: null,
  setLastResult: () => {},
});

export const EcgResultProvider = ({ children }: { children: ReactNode }) => {
  const [lastResult, setLastResult] = useState<EcgResult | null>(null);
  return (
    <EcgResultContext.Provider value={{ lastResult, setLastResult }}>
      {children}
    </EcgResultContext.Provider>
  );
};

export const useEcgResult = () => useContext(EcgResultContext);
