import type { ReactNode } from "react";

export type LegalDocument = {
  title: string;
  description: string;
  updated: string;
  summary: ReactNode;
  sections: { id: string; title: string; body: ReactNode }[];
};
