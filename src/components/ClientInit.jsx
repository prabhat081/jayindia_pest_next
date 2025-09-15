"use client";

import { useEffect } from "react";

export default function ClientInit() {
  useEffect(() => {
    // Import bootstrap JS only on client
    import("bootstrap/dist/js/bootstrap.bundle.min.js")
      .then(() => console.log("✅ Bootstrap JS loaded"))
      .catch((err) => console.error("Bootstrap JS failed:", err));
  }, []);

  return null;
}
