# API Contract — SmartDine Frontend ↔ Backend

This document describes ALL the API shapes required by the SmartDine frontend.

---

## 🚀 Combined API Specification (All Endpoints + Schemas)

```jsonc
{
  "POST /api/search": {
    "request": {
      "query": "something cheesy but not too expensive"
    },

    "response": {
      "results": [
        {
          "id": "sharmas-dhaba",
          "name": "Sharma's Dhaba",
          "cuisine": ["North Indian"],
          "price": "Budget",
          "rating": 4.3,
          "location": "Near College Gate",
          "tags": ["comfort", "filling", "thali"],
          "explanation": "You asked for cheap comfort food, so this matching place fits your craving."
        }
      ]
    }
  },

  "GET /api/surprise": {
    "response": {
      "result": {
        "id": "cheese-burst-cafe",
        "name": "Cheese Burst Café",
        "cuisine": ["Italian", "Fast Food"],
        "price": "Moderate",
        "rating": 4.1,
        "location": "Anna Nagar",
        "tags": ["cheesy", "snacks"],
        "explanation": "Here's a cheesy recommendation that matches your preferences!"
      }
    }
  },

  "RestaurantObjectSchema": {
    "id": "string",
    "name": "string",
    "cuisine": ["string"],
    "price": "Budget | Moderate | Premium",
    "rating": "number",
    "location": "string",
    "tags": ["string"],
    "explanation": "string"
  },

  "ErrorResponse": {
    "error": "Internal server error"
  }
}
