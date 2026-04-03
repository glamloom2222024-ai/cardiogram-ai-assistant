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
  scanCount: number;
}

const EcgResultContext = createContext<EcgResultContextType>({
  lastResult: null,
  setLastResult: () => {},
  scanCount: 0,
});

export const EcgResultProvider = ({ children }: { children: ReactNode }) => {
  const [lastResult, setLastResultState] = useState<EcgResult | null>(null);
  const [scanCount, setScanCount] = useState(0);

  const setLastResult = (r: EcgResult) => {
    setLastResultState(r);
    setScanCount((c) => c + 1);
  };

  return (
    <EcgResultContext.Provider value={{ lastResult, setLastResult, scanCount }}>
      {children}
    </EcgResultContext.Provider>
  );
};

export const useEcgResult = () => useContext(EcgResultContext);
