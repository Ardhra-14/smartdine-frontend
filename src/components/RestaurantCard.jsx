export default function RestaurantCard({
  name,
  cuisine,
  price,
  rating,
  location,
  tags,
  explanation,
  isTopPick = false,
  isAiPick = false, // 👈 NEW PROP
}) {
  return (
    <div
      className="
      rounded-2xl border 
      border-gray-300 dark:border-gray-800
      bg-white dark:bg-gray-900/70 
      p-4 sm:p-5 shadow-sm
      transition hover:border-blue-500/70 hover:shadow-lg hover:-translate-y-0.5
      animate-fade-in-up"
    >
      {/* Badges row: Top Match + AI Recommended */}
      <div className="mb-2 flex items-center gap-2">
        {isTopPick && (
          <p className="text-[10px] font-semibold uppercase tracking-wide 
            text-blue-600 dark:text-blue-300 
            bg-blue-50 dark:bg-blue-500/10 
            px-2 py-0.5 rounded-full">
            Top Match
          </p>
        )}

        {isAiPick && (
          <p className="text-[10px] font-semibold uppercase tracking-wide 
            text-purple-600 dark:text-purple-300 
            bg-purple-50 dark:bg-purple-500/10 
            px-2 py-0.5 rounded-full">
            AI Recommended
          </p>
        )}
      </div>

      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {name}
          </h3>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {cuisine?.join(", ")} • {price}
          </p>
        </div>
        <span
          className="rounded-full 
          bg-gray-100 dark:bg-gray-800
          px-2.5 py-1 text-xs font-medium 
          text-yellow-600 dark:text-yellow-300"
        >
          ⭐ {rating}
        </span>
      </div>

      {location && (
        <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
          {location}
        </p>
      )}

      {explanation && (
        <p className="mt-3 text-sm text-gray-800 dark:text-gray-200">
          {explanation}
        </p>
      )}

      {tags?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="
              rounded-full px-2 py-0.5 text-xs
              bg-gray-200 dark:bg-gray-800 
              text-gray-700 dark:text-gray-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
