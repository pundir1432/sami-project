"use client";

import { useEffect } from "react";

/** Loads Bootstrap's client-side JavaScript bundle once on mount. */
export default function BootstrapClient() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}
