"use client";

import { useState, useEffect } from "react";

export default function YearSpan() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>&copy; {year} Repostr. All rights reserved.</>;
}
