"use client";

type SkeletonCardProps = {
  lines?: number;
  showImage?: boolean;
};

export default function SkeletonCard({
  lines = 3,
  showImage = true,
}: SkeletonCardProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      {showImage && (
        <div className="skeleton-shimmer mb-4 h-40 w-full rounded-xl" />
      )}
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className="skeleton-shimmer rounded-lg"
            style={{
              height: 14,
              width: i === lines - 1 ? "60%" : "100%",
            }}
          />
        ))}
      </div>
      <div className="skeleton-shimmer mt-4 h-9 w-28 rounded-xl" />
    </div>
  );
}
