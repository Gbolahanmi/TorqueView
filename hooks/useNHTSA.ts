import { useState, useEffect, useRef } from "react";
import {
  getAllMakes,
  getModelsForMake,
  getModelsForMakeYear,
  getVehicleTypesForMake,
  decodeVIN,
  Make,
  Model,
  VehicleType,
} from "@/lib/nhtsa-service";

interface UseNHTSAState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// Simple cache to prevent duplicate API calls
const apiCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 1 * 60 * 1000; // 1 minute

function getCachedData(key: string) {
  const cached = apiCache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  apiCache.delete(key);
  return null;
}

function setCachedData(key: string, data: any) {
  apiCache.set(key, { data, timestamp: Date.now() });
}

/**
 * Hook to fetch all car manufacturers
 */
export function useMakes() {
  const [state, setState] = useState<UseNHTSAState<Make[]>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    // Check cache first
    const cached = getCachedData("makes");
    if (cached) {
      setState({ data: cached, loading: false, error: null });
      return;
    }

    const fetchData = async () => {
      try {
        const makes = await getAllMakes();
        setCachedData("makes", makes);
        setState({ data: makes, loading: false, error: null });
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    };

    fetchData();
  }, []);

  return state;
}

/**
 * Hook to fetch models for a specific manufacturer
 */
export function useModelsForMake(make: string | null) {
  const [state, setState] = useState<UseNHTSAState<Model[]>>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!make) return;

    // Check cache first
    const cacheKey = `models_${make}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      setState({ data: cached, loading: false, error: null });
      return;
    }

    const fetchData = async () => {
      setState({ data: null, loading: true, error: null });
      try {
        const models = await getModelsForMake(make);
        setCachedData(cacheKey, models);
        setState({ data: models, loading: false, error: null });
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    };

    fetchData();
  }, [make]);

  return state;
}

/**
 * Hook to fetch models for a specific manufacturer and year
 */
export function useModelsForMakeYear(make: string | null, year: number | null) {
  const [state, setState] = useState<UseNHTSAState<Model[]>>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!make || !year) return;

    // Check cache first
    const cacheKey = `models_${make}_${year}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      setState({ data: cached, loading: false, error: null });
      return;
    }

    const fetchData = async () => {
      setState({ data: null, loading: true, error: null });
      try {
        const models = await getModelsForMakeYear(make, year);
        setCachedData(cacheKey, models);
        setState({ data: models, loading: false, error: null });
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    };

    fetchData();
  }, [make, year]);

  return state;
}

/**
 * Hook to fetch vehicle types for a specific manufacturer
 */
export function useVehicleTypesForMake(make: string | null) {
  const [state, setState] = useState<UseNHTSAState<VehicleType[]>>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!make) return;

    // Check cache first
    const cacheKey = `types_${make}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      setState({ data: cached, loading: false, error: null });
      return;
    }

    const fetchData = async () => {
      setState({ data: null, loading: true, error: null });
      try {
        const types = await getVehicleTypesForMake(make);
        setCachedData(cacheKey, types);
        setState({ data: types, loading: false, error: null });
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    };

    fetchData();
  }, [make]);

  return state;
}

/**
 * Hook to decode a VIN
 */
export function useDecodeVIN(vin: string | null, year?: number) {
  const [state, setState] = useState<UseNHTSAState<Record<string, any>>>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!vin) return;

    // Check cache first
    const cacheKey = `vin_${vin}_${year || ""}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      setState({ data: cached, loading: false, error: null });
      return;
    }

    const fetchData = async () => {
      setState({ data: null, loading: true, error: null });
      try {
        const result = await decodeVIN(vin, year);
        setCachedData(cacheKey, result);
        setState({ data: result, loading: false, error: null });
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    };

    fetchData();
  }, [vin, year]);

  return state;
}
