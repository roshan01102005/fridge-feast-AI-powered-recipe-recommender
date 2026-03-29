const apiKey = "YOUR_API_KEY_HERE"; // Replace with your AI integration API key

export interface MealSummary {
    id: string;
    title: string;
    image: string;
    imageKeyword: string;
    category: string;
    area: string;
    usedIngredients: string[];
    missedIngredients: string[];
    youtubeUrl?: string;
    instructions?: string;
}

export async function fetchRecipesFromAI(ingredients: string[]): Promise<MealSummary[]> {
    const prompt = `
  I have these ingredients in my fridge: ${ingredients.join(', ')}.
  Suggest 9 great recipes I can make mostly using these ingredients. You can include common pantry staples.
  Return STRICTLY a JSON object with a single root key called "recipes" containing an array of objects.
  Each object must strictly match this structure:
  {
    "id": "A unique string ID like recipe_1",
    "title": "Recipe Name",
    "imageKeyword": "A single word for the main food item (e.g., 'chicken', 'pasta', 'soup').",
    "category": "Main Course",
    "area": "Italian",
    "usedIngredients": ["exact names of ingredients I have that are used"],
    "missedIngredients": ["exact names of ingredients I need to buy"],
    "instructions": "Step by step cooking instructions"
  }
  `;

    try {
        // Example implementation using a generic AI API endpoint.
        // You will need to replace this with your actual AI service fetch.
        const response = await fetch("https://api.example.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                messages: [
                    { role: 'system', content: 'You are a precise culinary AI that outputs strict JSON objects. You MUST output a JSON object containing a "recipes" array. Ensure image keywords are specific to cooked food and plated dishes.' },
                    { role: 'user', content: prompt }
                ],
                model: 'your-preferred-model',
                temperature: 0.2,
                response_format: { type: "json_object" }
            })
        });

        if (!response.ok) {
           throw new Error("HTTP error " + response.status);
        }

        const chatCompletion = await response.json();
        const content = chatCompletion.choices[0]?.message?.content || '{"recipes":[]}';
        const parsed = JSON.parse(content);
        const recipes = (parsed.recipes || []).map((r: any, idx: number) => ({
            ...r,
            image: `https://loremflickr.com/800/600/food,meal,dish,${encodeURIComponent(r.imageKeyword?.split('-')[0] || 'cooking')}?lock=${idx + Math.floor(Math.random() * 1000)}`
        }));
        return recipes;
    } catch (err) {
        console.error("AI API Error:", err);
        return [];
    }
}
