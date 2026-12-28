"use client";

export function BackButton({ label = "رجوع" }: { label?: string }) {
  return (
    <button
      onClick={() => {
        if (typeof window !== "undefined") {
          if (window.history.length > 1) {
            window.history.back();
          } else {
            window.location.href = "/";
          }
        }
      }}
      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition active:scale-95"
      aria-label="رجوع"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18l6-6-6-6" />
      </svg>
      {label}
    </button>
  );
}
