import GDPChart from "@/components/GDPChart";
import InflationChart from "@/components/InflationChart";
import PopulationChart from "@/components/PopulationChart";
import UnemploymentChart from "@/components/UnemploymentChart";
import AIInsights from "@/components/AIInsights";
import { fetchWorldBankData } from "@/lib/data/worldBank";
export default async function Home() {
  const gdpData = await fetchWorldBankData("NY.GDP.MKTP.KD.ZG");

const latestGDP = gdpData.at(-1) ?? null;
const inflationData = await fetchWorldBankData("FP.CPI.TOTL.ZG");

const latestInflation = inflationData.at(-1) ?? null;
  const populationData = await fetchWorldBankData("SP.POP.TOTL");

const latestPopulation = populationData.at(-1) ?? null;
  const unemploymentData = await fetchWorldBankData("SL.UEM.TOTL.ZS");

const latestUnemployment = unemploymentData.at(-1) ?? null;
if (
  !latestGDP ||
  !latestInflation ||
  !latestPopulation ||
  !latestUnemployment
) {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="rounded-xl bg-red-50 p-6 text-center">
        <h2 className="text-xl font-bold text-red-800">
          Economic Data Unavailable
        </h2>

        <p className="mt-2 text-red-700">
          We couldn't retrieve all the required economic data.
          Please try again later.
        </p>
      </div>
    </main>
  );
}
  const economicSummary = {
  gdpGrowth: {
    value: latestGDP.value,
    year: latestGDP.year,
  },

  inflation: {
    value: latestInflation.value,
    year: latestInflation.year,
  },

  population: {
    value: latestPopulation.value,
    year: latestPopulation.year,
  },

  unemployment: {
    value: latestUnemployment.value,
    year: latestUnemployment.year,
  },
};
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 bg-slate-950 p-6 text-white md:block">

        <h1 className="mb-12 text-2xl font-bold">
          Naija<span className="text-green-400">Insights</span>
        </h1>

        <nav className="space-y-5">
          <p className="rounded-lg bg-green-600 px-4 py-3">
            Dashboard
          </p>

          <p className="px-4 py-2 text-slate-400">
            Economic Indicators
          </p>

          <p className="px-4 py-2 text-slate-400">
            AI Insights
          </p>

          <p className="px-4 py-2 text-slate-400">
            About
          </p>
        </nav>

        <div className="absolute bottom-8 text-sm text-slate-500">
          Nigeria Economic Dashboard
        </div>

      </aside>

      {/* Main Content */}
      <main className="p-6 md:ml-64 md:p-10">

        {/* Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="text-sm text-slate-500">
              Welcome to
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
  Nigeria Economic Dashboard
</h2>

            <p className="mt-2 text-slate-500">
              Explore Nigeria's economic performance through data.
            </p>
          </div>

          <span className="rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Nigeria 🇳🇬
          </span>

        </header>

        {/* Statistics Cards */}
        <section>

          <h3 className="mb-5 text-xl font-semibold">
            Economic Overview
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
  title="GDP Growth"
  value={`${latestGDP.value.toFixed(2)}%`}
  description={`Latest available: ${latestGDP.year} | Source: World Bank`}
/>

            <StatCard
  title="Inflation Rate"
  value={`${latestInflation.value.toFixed(2)}%`}
  description={`Latest available: ${latestInflation.year} | Source: World Bank`}
/>

            <StatCard
  title="Population"
  value={new Intl.NumberFormat("en-NG").format(latestPopulation.value)}
  description={`Latest available: ${latestPopulation.year} | Source: World Bank`}
/>

            <StatCard
  title="Unemployment"
  value={`${latestUnemployment.value.toFixed(2)}%`}
  description={`Latest available: ${latestUnemployment.year} | Source: World Bank`}
/>

          </div>

        </section>

        {/* Charts Section */}
        <section className="mt-10">

          <h3 className="mb-5 text-xl font-semibold">
            Economic Trends
          </h3>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

            <div className="min-w-0 rounded-xl bg-white p-6 shadow-sm">
              <h4 className="font-semibold">
                GDP Growth Over Time
              </h4>

              <p className="mt-2 text-sm text-slate-500">
                Historical GDP growth in Nigeria.
              </p>

              <div className="mt-6">
  <GDPChart data={gdpData} />
</div>
            </div>

            <div className="min-w-0 rounded-xl bg-white p-6 shadow-sm">
              <h4 className="font-semibold">
                Inflation Trends
              </h4>

              <p className="mt-2 text-sm text-slate-500">
                Changes in Nigeria's inflation rate.
              </p>

              <div className="mt-6">
  <InflationChart data={inflationData} />
</div>
            </div>

          </div>
          <div className="min-w-0 mt-6 rounded-xl bg-white p-6 shadow-sm">
  <h4 className="font-semibold">
    Population Growth Over Time
  </h4>

  <p className="mt-2 text-sm text-slate-500">
    Historical population figures for Nigeria.
  </p>

  <div className="mt-6">
    <PopulationChart data={populationData} />
  </div>
</div>
{/* Unemployment Chart */}
<div className="min-w-0 mt-6 rounded-xl bg-white p-6 shadow-sm">
  <h4 className="font-semibold">
    Unemployment Rate Over Time
  </h4>

  <p className="mt-2 text-sm text-slate-500">
    Historical unemployment rates in Nigeria.
  </p>

  <div className="mt-6">
    <UnemploymentChart data={unemploymentData} />
  </div>
</div>

        </section>

        {/* AI Insights */}
<AIInsights data={economicSummary} />

        {/* Footer */}
        <footer className="mt-12 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          Nigeria Economic Insights Dashboard © 2026
        </footer>

      </main>

    </div>
  );
}


// Reusable Statistics Card
function StatCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h4 className="mt-3 text-3xl font-bold">
        {value}
      </h4>

      <p className="mt-2 text-xs text-slate-400">
        {description}
      </p>

    </div>
  );
}
