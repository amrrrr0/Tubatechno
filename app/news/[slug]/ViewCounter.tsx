"use client";

import { useEffect, useRef } from "react";
import { getApiUrl } from "@/utils/api";

interface ViewCounterProps {
  id: number;
}

export default function ViewCounter({ id }: ViewCounterProps) {
  const incremented = useRef(false);

  useEffect(() => {
    if (incremented.current) return;
    incremented.current = true;

    fetch(getApiUrl(`/api/news/id/${id}/view`), {
      method: "POST",
    }).catch(() => {
      // Backend offline — ignore silently so static mode stays error-free
    });
  }, [id]);

  return null;
}
