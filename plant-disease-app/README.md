# PlantCare AI – Local Setup

## Environment

Create a `.env.local` in the project root (same folder as `package.json`):

```
MONGODB_URI=mongodb://localhost:27017/
MONGODB_DB=plantcare_ai
# Preferred: add an OpenAI API key for best AI responses
OPENAI_API_KEY=
# Optional: fallback to Groq if OpenAI is not available
# Get one at https://console.groq.com and paste below
GROQ_API_KEY=
```

The API will first try `OPENAI_API_KEY` and then use `GROQ_API_KEY` if OpenAI is not configured. If neither is set, the chat API falls back to simple rule-based tips.

## Running locally

1. Ensure MongoDB is running on your machine on port 27017.
2. Install deps: `pnpm install` (or `npm install` / `yarn`)
3. Start dev server: `pnpm dev`
4. Open `/chatbot` and start chatting.



