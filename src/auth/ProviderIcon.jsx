import React from "react";

export function ProviderIcon({ google }) {
  return google ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285f4"
        d="M23.5 12.3q0-1.2-.2-2.3H12v4.6h6.5q-.5 2.2-2.4 3.4l3.8 3q3.6-3.3 3.6-8.7"
      />
      <path
        fill="#34a853"
        d="M12 24q4.8 0 7.9-3l-3.8-3q-1.6 1.2-4.1 1.2a7.2 7.2 0 0 1-6.8-5L1.3 17.3A12 12 0 0 0 12 24"
      />
      <path
        fill="#fbbc05"
        d="M5.2 14.2a7 7 0 0 1 0-4.4L1.3 6.7a12 12 0 0 0 0 10.6Z"
      />
      <path
        fill="#ea4335"
        d="M5.2 9.8A7.2 7.2 0 0 1 12 4.8q2.7 0 4.6 1.8l3.5-3.4A12 12 0 0 0 1.3 6.7Z"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13 6c-.3-3 2-5.6 5-6 .3 3-2.1 6-5 6M12 7c3 0 5.6-3.3 9.5 1-4.8 3.1-3.2 8.1.6 9.5-1.2 3-3.2 6.5-5.5 6.5-1.6 0-2.5-1-4.5-1-1.8 0-3 1-4.4 1C4 24-2 12 3.7 7.5 7 4.8 10 7 12 7" />
    </svg>
  );
}
