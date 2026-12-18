import React from "react";
import { TriangleAlert } from "lucide-react";

export function PhotoError({ crop }) {
  return (
    <section className="auth center">
      <h2>Photo upload failed</h2>
      <p>Check your connection and try again.</p>
      <div className="crop failed">
        <TriangleAlert />
        Upload failed
      </div>
      <div className="row">
        <button onClick={() => crop()}>Cancel</button>
        <button
          className="dark"
          onClick={() => {
            crop();
            requestAnimationFrame(() =>
              document.querySelector(".avatar input")?.click(),
            );
          }}
        >
          Try Again
        </button>
      </div>
    </section>
  );
}
