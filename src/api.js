// api.js
// Centralized API helper functions for SmartDine frontend.
// Encapsulates axios calls so components stay clean and focused on UI logic.

import axios from "axios";

// Base URL for backend API.
// Comes from Vite env variable so it can change between dev/prod without code changes.
const API_BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

/**
 * Search restaurants based on a natural language query.
 * @param {string} query - user’s free-text craving, mood, or budget description.
 * @returns {Promise<Array>} - array of restaurant objects from backend.
 */
export const searchRestaurants = async (query) => {
  const response = await axios.post(`${API_BASE}/api/search`, { query });
  // Backend is expected to return: { results: [Restaurant, ...] }
  return response.data.results;
};

/**
 * Get a single "surprise me" restaurant suggestion.
 * @returns {Promise<Object>} - a single restaurant object.
 */
export const surpriseRestaurant = async () => {
  const response = await axios.get(`${API_BASE}/api/surprise`);
  // Backend is expected to return: { result: Restaurant }
  return response.data.result;
};

/**
 * Frontend-only mock "AI" suggestion helper.
 * It inspects the user's partial query and returns:
 *  - a natural-language suggestion sentence
 *  - an optional matching restaurant object
 *
 * Later, this can be replaced by a real backend / LLM-powered endpoint
 * without changing the frontend usage.
 *
 * @param {string} partialQuery
 * @returns {Promise<{ suggestion: string, restaurant: object | null }>}
 */

export const localAiSuggest = async (partialQuery) => {
  await new Promise((res) => setTimeout(res, 300));

  const q = partialQuery.toLowerCase().trim();

  // Rule 1: Kerala-style food in Ukkadam
  if (q.includes("kerala") && q.includes("ukkadam")) {
    const restaurant = {
      id: "thalassery-ukkadam",
      name: "Thalassery Restaurant",
      cuisine: ["Kerala", "South Indian"],
      price: "Moderate",
      rating: 4.5,
      location: "Ukkadam, Coimbatore",
      tags: ["kerala style", "seafood", "family"],
      explanation:
        "A popular spot in Ukkadam for authentic Kerala-style meals and seafood with homely flavours.",
    };

    const suggestion =
      "Try Meen Pollichathu at Thalassery Restaurant — spicy coconut masala wrapped in banana leaf. Pure Kerala taste!";

    return { suggestion, restaurant };
  }

  // Rule 2: Cheap biryani (around Rs 200)
  if (
    q.includes("biryani") &&
    (q.includes("rs 200") || q.includes("₹200") || q.includes(" 200"))
  ) {
    const restaurant = {
      id: "budget-biryani-house",
      name: "Budget Biryani House",
      cuisine: ["Biryani", "North Indian", "South Indian"],
      price: "Budget",
      rating: 4.0,
      location: "Near Bus Stand",
      tags: ["biryani", "budget", "student friendly"],
      explanation:
        "Great choice if you want filling biryani under ₹200 — popular among students for its quantity and taste.",
    };

    const suggestion =
      "Craving biryani under ₹200? Try Budget Biryani House — student-friendly portions without breaking your wallet.";

    return { suggestion, restaurant };
  }

  // Rule 3: Pizza in Saravanampatti
  if (q.includes("pizza") && q.includes("saravanampatti")) {
    const restaurant = {
      id: "campus-pizza-cafe",
      name: "Campus Pizza Café",
      cuisine: ["Pizza", "Fast Food"],
      price: "Moderate",
      rating: 4.2,
      location: "Saravanampatti",
      tags: ["pizza", "casual", "hangout"],
      explanation:
        "A cozy spot in Saravanampatti for cheese-loaded pizzas and quick bites — perfect for group hangouts.",
    };

    const suggestion =
      "In the mood for pizza in Saravanampatti? Check out Campus Pizza Café for cheese-loaded pies and a chill vibe.";

    return { suggestion, restaurant };
  }

  // Rule 4: Spicy cravings (generic)
  if (q.includes("spicy") || q.includes("fire") || q.includes("very hot")) {
    const restaurant = {
      id: "spice-route-biryani",
      name: "Spice Route Biryani Corner",
      cuisine: ["Biryani", "Hyderabadi", "South Indian"],
      price: "Moderate",
      rating: 4.3,
      location: "Race Course",
      tags: ["spicy", "biryani", "non-veg"],
      explanation:
        "Known for its fiery biryani and bold masalas — great if you really want that spicy kick.",
    };

    const suggestion =
      "Want something really spicy? Try Spice Route Biryani Corner — their biryanis and gravies have serious heat and flavour.";

    return { suggestion, restaurant };
  }

  // Rule 5: Healthy / light food
  if (
    q.includes("healthy") ||
    q.includes("light") ||
    q.includes("diet") ||
    q.includes("salad")
  ) {
    const restaurant = {
      id: "green-bowl-cafe",
      name: "Green Bowl Café",
      cuisine: ["Healthy", "Salads", "Continental"],
      price: "Moderate",
      rating: 4.2,
      location: "RS Puram",
      tags: ["healthy", "salad", "light meals"],
      explanation:
        "Perfect if you're looking for salads, grain bowls, and light meals without feeling too heavy.",
    };

    const suggestion =
      "Looking for something healthy and light? Green Bowl Café has salads and grain bowls that won't make you feel too full.";

    return { suggestion, restaurant };
  }

  // Default / generic case
  if (!q) {
    return { suggestion: "", restaurant: null };
  }

  const genericSuggestion = `Looking for "${q}" nearby? I’ll try to match places with that craving, mood, and budget.`;

  return {
    suggestion: genericSuggestion,
    restaurant: null,
  };
};
