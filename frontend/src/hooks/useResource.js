import { useCallback, useEffect, useReducer, useRef } from "react";
import { apiRequest } from "../constants/api";
import { RESOURCES } from "../constants/adminResources";

const CACHE_TTL = 60_000;
const resourceCache = new Map();

const initialState = { items: [], loading: true, busy: false, error: "" };

function reducer(state, action) {
  switch (action.type) {
    case "load/start":
      return { ...state, loading: true, error: "" };
    case "load/success":
      return { ...state, loading: false, items: action.payload };
    case "request/start":
      return { ...state, busy: true, error: "" };
    case "request/error":
      return { ...state, busy: false, loading: false, error: action.payload };
    case "save/success":
      return { ...state, busy: false };
    case "delete/success":
      return {
        ...state,
        busy: false,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    default:
      return state;
  }
}

export function useResource(resourceKey) {
  const endpoint = RESOURCES[resourceKey]?.endpoint;
  const [state, dispatch] = useReducer(reducer, initialState);
  const abortRef = useRef(null);

  const load = useCallback(
    async ({ force = false } = {}) => {
      if (!endpoint) return;

      const cached = resourceCache.get(endpoint);
      const cacheIsFresh =
        cached && Date.now() - cached.timestamp < CACHE_TTL;

      if (!force && cacheIsFresh) {
        dispatch({ type: "load/success", payload: cached.items });
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      dispatch({ type: "load/start" });
      try {
        const response = await apiRequest(endpoint, {
          signal: controller.signal,
        });
        const items = response.data ?? [];
        resourceCache.set(endpoint, { items, timestamp: Date.now() });
        dispatch({ type: "load/success", payload: items });
      } catch (error) {
        if (error.name === "AbortError") return;
        dispatch({ type: "request/error", payload: error.message });
      }
    },
    [endpoint]
  );

  useEffect(() => {
    load();
    return () => abortRef.current?.abort();
  }, [load]);

  async function saveRecord(id, values) {
    dispatch({ type: "request/start" });
    try {
      await apiRequest(id ? `${endpoint}/${id}` : endpoint, {
        method: id ? "PATCH" : "POST",
        body: JSON.stringify(values),
      });
      resourceCache.delete(endpoint);
      dispatch({ type: "save/success" });
      await load({ force: true });
      return true;
    } catch (error) {
      dispatch({ type: "request/error", payload: error.message });
      return false;
    }
  }

  async function deleteRecord(id) {
    dispatch({ type: "request/start" });
    try {
      await apiRequest(`${endpoint}/${id}`, { method: "DELETE" });
      resourceCache.delete(endpoint);
      dispatch({ type: "delete/success", payload: id });
    } catch (error) {
      dispatch({ type: "request/error", payload: error.message });
    }
  }

  return { ...state, load, saveRecord, deleteRecord };
}
