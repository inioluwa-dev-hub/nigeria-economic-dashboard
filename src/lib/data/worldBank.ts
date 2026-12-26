const BASE_URL = "https://api.worldbank.org/v2/country/NGA/indicator";

export type EconomicData = {
  year: number;
  value: number;
};

export async function fetchWorldBankData(
  indicator: string
): Promise<EconomicData[]> {
  const url = `${BASE_URL}/${indicator}?format=json&per_page=100`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch World Bank data");
  }

  const data = await response.json();

  if (!data || !data[1]) {
    throw new Error("No data available for this indicator");
  }

  const records: EconomicData[] = data[1]
    .filter((item: any) => item.value !== null)
    .map((item: any) => ({
      year: Number(item.date),
      value: Number(item.value),
    }));

  return records.reverse();
}