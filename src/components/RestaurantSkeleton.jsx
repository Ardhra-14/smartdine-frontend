export default function RestaurantSkeleton() {
  return (
    <div className="rounded-2xl border 
      border-gray-300 dark:border-gray-800 
      bg-white dark:bg-gray-900/70 
      p-4 sm:p-5 shadow-sm animate-pulse">

      <div className="flex items-start justify-between gap-2">
        <div className="space-y-2">
          <div className="h-4 w-40 rounded bg-gray-300 dark:bg-gray-700" />
          <div className="h-3 w-28 rounded bg-gray-200 dark:bg-gray-800" />
        </div>
        <div className="h-6 w-12 rounded-full bg-gray-200 dark:bg-gray-800" />
      </div>

      <div className="mt-3 h-3 w-32 rounded bg-gray-200 dark:bg-gray-800" />

      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-gray-200 dark:bg-gray-800" />
        <div className="h-3 w-5/6 rounded bg-gray-200 dark:bg-gray-800" />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <div className="h-5 w-16 rounded-full bg-gray-200 dark:bg-gray-800" />
        <div className="h-5 w-20 rounded-full bg-gray-200 dark:bg-gray-800" />
        <div className="h-5 w-14 rounded-full bg-gray-200 dark:bg-gray-800" />
      </div>

      <div className="h-4 w-40 rounded bg-gray-300 dark:bg-gray-700 shimmer" />
      <div className="h-3 w-28 rounded bg-gray-200 dark:bg-gray-800 shimmer" />

    </div>
  );
}
