import React from "react";
import { TriangleAlert } from "lucide-react";

export function Warning({ children }) {
  return children ? (
    <div role="alert">
      <TriangleAlert /> {children}
    </div>
  ) : null;
}
