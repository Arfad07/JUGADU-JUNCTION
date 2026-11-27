
const memories = new Map();

async function askGemini(agentName, prompt) {
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/gemini-3.8-flash:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are the ${agentName} of MUSAFIR, an AI travel platform.
Give practical, honest and structured travel advice.
Do not invent live prices, availability or verified facts.

${prompt}`
          }]
        }]
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      `${agentName} failed: ${JSON.stringify(data)}`
    );
  }

  return data.candidates?.[0]?.content?.parts
    ?.map(part => part.text || "")
    .join("") || "No result generated.";
}

async function runTravelAgents(trip) {
  const { destination, days, travellers, budget, interests } = trip;

  const memoryKey = destination.toLowerCase();
  const previousPreferences = memories.get(memoryKey) || "No previous preferences.";

  // Agent 1: Research
  const research = await askGemini(
    "Research Agent",
    `Research ${destination} for a ${days}-day trip.
     Give useful attractions, travel considerations and practical tips.
     Clearly identify information that needs verification.`
  );

  // Agent 2: Budget
  const budgetPlan = await askGemini(
    "Budget Agent",
    `Prepare an estimated budget for ${destination}.
     Days: ${days}
     Travellers: ${travellers}
     Total user budget: ${budget}
     Research information: ${research}
     Give a category-wise cost estimate and state assumptions.
     Do not claim prices are live or confirmed.`
  );

  // Agent 3: Local Discovery
  const localPlaces = await askGemini(
    "Local Discovery Agent",
    `Suggest local attractions, food experiences and cultural activities
     in ${destination}.
     Interests: ${interests}
     Research: ${research}
     Mention that opening times and availability must be checked.`
  );

  // Agent 4: Travel Planner
  const itinerary = await askGemini(
    "Travel Planner Agent",
    `Create a ${days}-day itinerary for ${travellers} travellers
     visiting ${destination}.
     Interests: ${interests}
     Budget plan: ${budgetPlan}
     Research: ${research}
     Local discoveries: ${localPlaces}
     Make a practical day-wise plan.`
  );

  // Agent 5: Memory Agent
  const memory = await askGemini(
    "Memory Agent",
    `Summarize the user's travel preferences for future planning.
     Current preferences: ${interests}
     Previous preferences: ${previousPreferences}
     Return a short preference summary.`
  );

  memories.set(memoryKey, memory);

  return {
    success: true,
    destination,
    agents: {
      research,
      budget: budgetPlan,
      localDiscovery: localPlaces,
      travelPlanner: itinerary,
      memory
    },
    finalPlan: itinerary
  };
}

module.exports = { runTravelAgents };
