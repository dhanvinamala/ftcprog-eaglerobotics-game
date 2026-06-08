{
  "entities": {
    "UserProgress": {
      "title": "User Progress",
      "description": "Stores user completion state and score for the leaderboard",
      "type": "object",
      "properties": {
        "displayName": { "type": "string" },
        "photoURL": { "type": "string" },
        "completedSystems": { 
          "type": "array",
          "items": { "type": "number" }
        },
        "placementDone": { "type": "boolean" },
        "placementScore": { "type": "number" },
        "totalCompleted": { "type": "number" },
        "updatedAt": { "type": "timestamp" }
      },
      "required": ["displayName", "completedSystems", "placementDone", "totalCompleted", "updatedAt"]
    }
  },
  "firestore": {
    "/users/{userId}": {
      "schema": "UserProgress",
      "description": "User progress details"
    }
  }
}
