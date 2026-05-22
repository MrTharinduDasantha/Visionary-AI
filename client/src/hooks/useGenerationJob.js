// Polls a generation by id until it's done/failed.
// Useful for resumable/async UIs (e.g. user navigates away then returns).

import { useEffect, useState } from "react";
import { generationAPI } from "../api/generation.api";

export const useGenerationJob = (generationId, { interval = 2500 } = {}) => {
  const [generation, setGeneration] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!generationId) return;

    let active = true;
    let timer;

    const poll = async () => {
      try {
        const { data } = await generationAPI.getById(generationId);
        if (!active) return;

        const gen = data.data.generation;
        setGeneration(gen);

        // Continue polling only while still processing
        if (["pending", "processing"].includes(gen.status)) {
          timer = setTimeout(poll, interval);
        }
      } catch (err) {
        if (active) setError(err.response?.data?.message || err.message);
      }
    };

    poll();

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [generationId, interval]);

  return { generation, error };
};
