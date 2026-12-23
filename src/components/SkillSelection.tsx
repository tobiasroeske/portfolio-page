"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Skill } from "@/content/skills";

const SkillSelectionContext = createContext<{
  selected: Skill | null;
  select: (skill: Skill | null) => void;
}>({ selected: null, select: () => {} });

/** Shares the selected skill between the skills detail and the launcher list. */
export function SkillSelectionProvider({ children }: { children: ReactNode }) {
  const [selected, select] = useState<Skill | null>(null);
  return (
    <SkillSelectionContext value={{ selected, select }}>
      {children}
    </SkillSelectionContext>
  );
}

export const useSkillSelection = () => useContext(SkillSelectionContext);
