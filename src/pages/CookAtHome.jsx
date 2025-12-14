export default function CookAtHome() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">

      <section className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold">Cook at Home</h1>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          Upload a photo of your ingredients, and SmartDine will suggest recipes.
        </p>
      </section>

      <section className="rounded-2xl border 
        border-gray-300 dark:border-gray-800 
        bg-white dark:bg-gray-900/70 p-5 space-y-4">

        <p className="text-sm text-gray-700 dark:text-gray-300">
          Upload an image of your fridge, pantry, or ingredients:
        </p>

        <label
          className="inline-flex cursor-pointer items-center justify-center rounded-xl 
            border border-dashed 
            border-gray-400 dark:border-gray-600
            bg-white dark:bg-gray-900 
            px-5 py-3 text-sm
            text-gray-700 dark:text-gray-200
            hover:border-blue-500 transition">
          📷 Choose Image
          <input type="file" accept="image/*" className="hidden" />
        </label>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Detected Ingredients</h2>
        <div className="flex flex-wrap gap-2">
          {["Tomato", "Onion", "Cheese", "Bread"].map((ing) => (
            <span
              key={ing}
              className="rounded-full px-3 py-1 text-xs
                bg-gray-200 dark:bg-gray-800
                text-gray-700 dark:text-gray-200"
            >
              {ing}
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Recipe Suggestions</h2>

        <div className="grid gap-3 sm:grid-cols-2">
          {[1, 2].map((id) => (
            <div
              key={id}
              className="rounded-2xl border 
                border-gray-300 dark:border-gray-800 
                bg-white dark:bg-gray-900/70 
                p-4 space-y-2"
            >
              <div className="h-4 w-40 rounded bg-gray-300 dark:bg-gray-700" />
              <div className="h-3 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-3 w-2/3 rounded bg-gray-200 dark:bg-gray-800" />
              <span className="inline-block mt-2 rounded-full px-3 py-1 text-xs
                bg-gray-200 dark:bg-gray-800
                text-gray-700 dark:text-gray-300">
                #mock-recipe
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
