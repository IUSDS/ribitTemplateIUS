import React from "react";

/**
 * Loading component.
 * Displays a spinning loader, typically used during route transitions or data fetching.
 */
export default function loading() {
  return (
    <main className="h-screen flex justify-center items-center">
      <div className="h-12 w-12 rounded-full border-t-[4px] border-black dark:border-textPrimary animate-spin"></div>
    </main>
  );
}
