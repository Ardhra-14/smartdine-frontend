import { useState, useEffect } from "react";
import RestaurantCard from "../components/RestaurantCard";
import RestaurantSkeleton from "../components/RestaurantSkeleton";

// Import AI suggestion + API calls
import {
  searchRestaurants,
  surpriseRestaurant,
  localAiSuggest,
} from "../api";

export default function Home() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);

  // AI Suggestion States
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [aiMatch, setAiMatch] = useState(null); // holds matched restaurant

  // TEMP mock data
  const mockResults = [
    {
      id: 1,
      name: "Sharma's Dhaba",
      cuisine: ["North Indian"],
      price: "Budget",
      rating: 4.3,
      location: "Near College Gate",
      tags: ["comfort", "filling", "thali"],
      explanation:
        "You wanted cheap and comforting food — their thali is filling and very popular with students.",
    },
    {
      id: 2,
      name: "Cheese Burst Café",
      cuisine: ["Italian", "Fast Food"],
      price: "Moderate",
      rating: 4.1,
      location: "Anna Nagar",
      tags: ["cheesy", "snacks"],
      explanation:
        "You mentioned cheesy cravings — they specialize in cheese-loaded sandwiches and pasta.",
    },
  ];

  // ⭐ AI Suggestion Logic (debounced)
  useEffect(() => {
    if (!query || query.trim().length < 3) {
      setAiSuggestion("");
      setAiMatch(null);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        setIsSuggesting(true);
        const { suggestion, restaurant } = await localAiSuggest(query);

        setAiSuggestion(suggestion || "");
        setAiMatch(restaurant);
      } catch (e) {
        setAiSuggestion("");
        setAiMatch(null);
      } finally {
        setIsSuggesting(false);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8">
      {/* Hero */}
      <section className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 dark:text-white">
          Tell me what you feel like eating
        </h1>

        <p className="max-w-2xl text-sm sm:text-base text-gray-700 dark:text-gray-300">
          Type your craving — like{" "}
          <span className="italic text-gray-900 dark:text-gray-100">
            "something cheesy but not too expensive"
          </span>{" "}
          — and I’ll suggest a place that fits your mood & budget.
        </p>
      </section>

      {/* Search + Chips */}
      <section className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          {/* Search Input */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='e.g. "comfort food after a rough day"'
            className="w-full rounded-xl border 
              border-gray-300 dark:border-gray-700 
              bg-white dark:bg-gray-900
              px-4 py-3 text-sm sm:text-base 
              text-gray-900 dark:text-gray-100
              outline-none ring-blue-500/60
              placeholder:text-gray-400 dark:placeholder:text-gray-500
              focus:border-blue-500 focus:ring-2"
          />

          {/* Search Button */}
          <button
            disabled={isLoading || !query.trim()}
            onClick={async () => {
              if (!query.trim() || isLoading) return;

              setIsLoading(true);
              setError(null);
              setResults([]);

              try {
                const realResults = await searchRestaurants(query);

                setTimeout(() => {
                  setResults(realResults);
                  setIsLoading(false);
                }, 800);
              } catch (err) {
                setTimeout(() => {
                  setResults(mockResults);
                  setError("Backend not reachable. Showing mock results.");
                  setIsLoading(false);
                }, 800);
              }
            }}
            className={`rounded-xl px-5 py-3 text-sm font-medium text-white shadow transition
              ${
                isLoading || !query.trim()
                  ? "bg-blue-400/60 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
          >
            {isLoading ? "Finding options..." : "Search"}
          </button>
        </div>

        {/* ⭐ AI Suggestion UI */}
        <div className="min-h-[20px]">
          {isSuggesting && !aiSuggestion && (
            <p className="mt-1 text-xs text-gray-400 italic">Thinking…</p>
          )}

          {aiSuggestion && (
            <div className="mt-1 flex flex-col sm:flex-row sm:items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <span className="italic">AI suggestion: "{aiSuggestion}"</span>

              {aiMatch && (
                <button
                  onClick={() => {
                    setQuery(aiSuggestion);

                    // tag the restaurant as AI-picked
                    const aiRestaurant = { ...aiMatch, isAiPick: true };

                    setResults([aiRestaurant]);
                    setError(null);
                  }}
                  className="self-start sm:self-auto rounded-full border border-blue-400 px-3 py-1 
                             text-[11px] text-blue-600 dark:text-blue-300 
                             hover:bg-blue-50 dark:hover:bg-blue-500/10 transition"
                >
                  Use AI pick & show place
                </button>
              )}
            </div>
          )}
        </div>

        {/* Prompt Chips */}
        <div className="flex flex-wrap gap-2">
          {[
            "Comfort food after a long day",
            "Cheesy but cheap",
            "Spicy biryani",
            "Healthy & light",
          ].map((p) => (
            <button
              key={p}
              onClick={() => setQuery(p)}
              className="rounded-full border 
                border-gray-300 dark:border-gray-700
                bg-white dark:bg-gray-900
                px-3 py-1 text-xs sm:text-sm 
                text-gray-700 dark:text-gray-300
                hover:border-blue-500 hover:text-blue-500 
                dark:hover:text-blue-300
                transition hover:-translate-y-0.5 hover:shadow-sm"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Surprise Me */}
        <button
          onClick={async () => {
            if (isLoading) return;

            setIsLoading(true);
            setError(null);
            setResults([]);

            try {
              const randomResult = await surpriseRestaurant();

              setTimeout(() => {
                setResults([randomResult]);
                setIsLoading(false);
              }, 800);
            } catch (err) {
              const randomRestaurant =
                mockResults[Math.floor(Math.random() * mockResults.length)];

              setTimeout(() => {
                setResults([randomRestaurant]);
                setError("Backend offline. Showing a mock surprise pick.");
                setIsLoading(false);
              }, 800);
            }
          }}
          className="mt-2 inline-flex items-center justify-center rounded-full 
            border border-purple-400 dark:border-purple-500/60
            bg-purple-100 dark:bg-purple-500/10 
            px-4 py-2 text-sm font-medium 
            text-purple-700 dark:text-purple-200
            hover:bg-purple-200 dark:hover:bg-purple-500/20
            hover:-translate-y-0.5 hover:shadow-md
            transition"
        >
          🎲 Surprise Me
        </button>
      </section>

      {/* Results */}
      <section className="mt-6 space-y-4">
        {isLoading && (
          <div className="space-y-3">
            <RestaurantSkeleton />
            <RestaurantSkeleton />
          </div>
        )}

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}

        {!isLoading && !error && results.length === 0 && (
          <p className="text-sm text-gray-600 dark:text-gray-500">
            Your recommendations will appear here after you search or hit
            “Surprise Me”.
          </p>
        )}

        {!isLoading && results.length > 0 && (
          <div className="space-y-3">
            {results.map((restaurant, index) => (
              <RestaurantCard
                key={restaurant.id}
                {...restaurant}
                isTopPick={index === 0}
                isAiPick={restaurant.isAiPick}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
