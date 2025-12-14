export default function About() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-4">

      <h1 className="text-2xl sm:text-3xl font-semibold">About SmartDine</h1>

      <p className="text-sm text-gray-700 dark:text-gray-300 max-w-3xl">
         SmartDine is an AI-powered food discovery assistant built for college
        students and young professionals. Instead of manually browsing through
        lists, you simply describe what you're craving in natural language, and
        SmartDine suggests restaurants that match your mood, budget, and taste.
      </p>

      <p className="text-sm text-gray-700 dark:text-gray-300 max-w-3xl">
        This prototype was built as part of a hiring process, with an emphasis
        on AI-first UX: conversational search, context-aware recommendations,
        and clear explanations. The frontend is implemented using React and
        Tailwind CSS, and the backend (in progress) will leverage an LLM and a
        curated local restaurant dataset for intelligent matching.
      </p>

    </main>
  );
}
