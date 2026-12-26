# Nigeria Economic Insights Dashboard 🇳🇬

An interactive economic dashboard that visualizes Nigeria's key economic indicators using World Bank data and AI-generated insights.

## 🚀 Live Demo

[View Live Dashboard](https://nigeria-economic-dashboard-three.vercel.app/)

## 📸 Screenshots & Demo

### Desktop View
![Desktop Dashboard](./assets/desktop-dashboard.png)

### Mobile View
![Mobile Dashboard](./assets/mobile-dashboard.png)

### Demo Video
[Watch the Dashboard Demo](./assets/dashboard-demo.mp4)

## ✨ Features

- **GDP Growth:** Visualizes Nigeria's annual GDP growth.
- **Inflation:** Displays historical inflation trends.
- **Population:** Tracks population changes over time.
- **Unemployment:** Visualizes unemployment trends.
- **AI Economic Insights:** Uses AI to summarize economic data, identify patterns, explain implications, and highlight important cautions.
- **Interactive Charts:** Displays economic trends using responsive line charts.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.
- **Live Data:** Retrieves economic indicators from the World Bank API.

## 🛠️ Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Recharts
- Vercel AI SDK
- OpenAI API
- Zod
- World Bank API

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/inioluwa-dev-hub/nigeria-economic-dashboard.git
```

### 2. Navigate into the project

```bash
cd nigeria-economic-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

Add your OpenAI API key:

```env
OPENAI_API_KEY=your_api_key_here
```

Never commit your actual API key to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🧠 Key Technical Decisions

- Used the World Bank API as the source of economic data.
- Used Next.js server-side data fetching to retrieve economic indicators.
- Used Recharts to create responsive data visualizations.
- Used the Vercel AI SDK with OpenAI to generate structured economic insights.
- Used Zod to define and validate the AI response structure.
- Kept the OpenAI API key on the server rather than exposing it in client-side code.
- Included error handling for unavailable economic data and failed AI requests.

## ♿ Accessibility

The dashboard uses a responsive layout and clear content sections.

Screen-reader compatibility and formal accessibility testing have not yet been fully evaluated.

## ⚠️ Limitations

- Economic data availability depends on the World Bank API.
- Different indicators may have different latest available reporting years.
- AI-generated insights are explanatory summaries and should not be treated as definitive economic conclusions.
- The dashboard does not establish causal relationships between economic indicators.

## 🔮 Future Improvements

- Add more Nigerian economic indicators.
- Introduce date-range filters.
- Add downloadable charts and reports.
- Improve accessibility testing.
- Add historical comparisons and more advanced data analysis.

## 📊 Data Source

[World Bank Open Data](https://data.worldbank.org/country/nigeria)

## 📄 License

This project is licensed under the MIT License.
