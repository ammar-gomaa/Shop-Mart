import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      className="min-h-screen flex justify-center items-center bg-white dark:bg-gray-900"
    >
      {/* Wave Dots Loading Animation */}
      <div className="flex items-center gap-3">
        <div
          className="w-6 h-6 bg-black rounded-full animate-bounce"
          style={{ animationDelay: "0ms", animationDuration: "800ms" }}
        ></div>
        <div
          className="w-6 h-6 bg-black rounded-full animate-bounce"
          style={{ animationDelay: "200ms", animationDuration: "800ms" }}
        ></div>
        <div
          className="w-6 h-6 bg-black rounded-full animate-bounce"
          style={{ animationDelay: "400ms", animationDuration: "800ms" }}
        ></div>
        <div
          className="w-6 h-6 bg-black rounded-full animate-bounce"
          style={{ animationDelay: "600ms", animationDuration: "800ms" }}
        ></div>
        <div
          className="w-6 h-6 bg-black rounded-full animate-bounce"
          style={{ animationDelay: "800ms", animationDuration: "800ms" }}
        ></div>
      </div>

      <span className="sr-only">Loading...</span>
    </div>
  );
}
