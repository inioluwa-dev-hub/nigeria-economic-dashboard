# Nigeria Economic Insights Dashboard

### Problem
Understanding Nigeria's economic performance requires examining several indicators across different reporting years and data sources. I wanted to build a dashboard that makes these indicators easier to explore and understand without requiring users to navigate multiple datasets.

### Constraints
I wanted to build the project using publicly available economic data while keeping the application responsive across desktop and mobile devices. Another challenge was integrating AI-generated explanations without exposing sensitive API credentials in the browser. Data availability also required careful handling because different economic indicators may have different latest reporting years.

### Decisions
I chose the World Bank API as the source of economic data because it provides publicly accessible historical indicators for Nigeria. I used Next.js, TypeScript and Tailwind CSS to build the application, with Recharts for data visualization.

I integrated the Vercel AI SDK with OpenAI to generate structured economic insights, including summaries, observations, implications and cautions. Zod was used to define the expected response structure. I also implemented error handling for unavailable data and unsuccessful AI requests.

### Results
The finished application displays four economic indicators: GDP growth, inflation, population and unemployment. Each indicator has a corresponding chart and latest available data card.

The dashboard works on desktop and mobile devices. I successfully tested the live deployment, AI insights generation and browser console, with no errors observed during those checks.

### What I'd Do Next
I would introduce date-range filters, additional economic indicators, downloadable reports and more advanced comparisons. I would also conduct formal accessibility testing and explore additional ways to make the insights more useful to students, researchers and other users.