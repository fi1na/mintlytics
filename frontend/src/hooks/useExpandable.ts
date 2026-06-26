import { useState, useCallback } from "react";

export function useExpandable(defaultId: string | null = null) {
  const [expandedId, setExpandedId] = useState<string | null>(defaultId);

  const toggle = useCallback((id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  }, []);

  const isExpanded = useCallback(
    (id: string) => expandedId === id,
    [expandedId],
  );

  const collapse = useCallback(() => setExpandedId(null), []);

  return { expandedId, toggle, isExpanded, collapse };
}
