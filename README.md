# MUSAFIR — Har Safar, Smart Safar

A responsive travel-planning prototype inspired by the supplied Tripzy reference website, rebranded as **MUSAFIR**.

## Current prototype features
- Responsive landing page and destination discovery cards
- Trip preference form (destination, date, travellers, budget and interests)
- Locally generated sample itinerary preview
- AI-agent architecture showcase: Travel Planner, Budget, Research and Local Discovery
- Demo travel assistant with sample responses
- Safety information section and multilingual UI selector

## Important prototype notes
This version is a frontend prototype. The itinerary and assistant use clearly labelled demo/local content. Live LLM calls, RAG retrieval, verified hotel/transport APIs, persistent memory, live maps, real SOS and payments are **not connected yet**. Do not present those as working integrations.

## Tech stack
- React 18
- Vite 6
- CSS
- Lucide React icons

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the `MUSAFIR` folder in VS Code.
3. Open Terminal in that folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment
```bash
npm run build
npm run preview
```
Deploy the project to Vercel or another static hosting provider. For Vercel, import the GitHub repository and use the default Vite settings.

## GitHub upload
Create a new **public** GitHub repository named `musafir-travel-planner`, then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Build MUSAFIR travel planner prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/musafir-travel-planner.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username.

## Team
Add your actual team members' names and roles here before submission.
