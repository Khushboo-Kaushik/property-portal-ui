"use client";

import { useEffect, useState } from "react";

export default function usePredictionHistory() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const saved =
      localStorage.getItem("prediction-history");

    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const addPrediction = (item: any) => {
    const updated = [item, ...history];

    setHistory(updated);

    localStorage.setItem(
      "prediction-history",
      JSON.stringify(updated)
    );
  };

  return {
    history,
    addPrediction,
  };
}