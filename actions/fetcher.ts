"use server";

import queryString from "query-string";

const BASE_URL = process.env.COINGECKO_BASE_URL;
const API_KEY = process.env.COINGECKO_API_KEY;

if (!BASE_URL) throw new Error("Could not get base url");
if (!API_KEY) throw new Error("Could not get Api key");

type Params = {
  [key: string]: string | string[] | number | boolean | undefined;
};

export async function fetcher<T>(
  endpoint: string,
  params?: Params,
  revalidate: number = 60,
): Promise<T | undefined> {
  const url = queryString.stringifyUrl(
    {
      url: `${BASE_URL}/${endpoint}`,
      query: params,
    },
    { skipEmptyString: true, skipNull: true },
  );

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "x-cg-pro-api-key": API_KEY,
        "Content-Type": "application/json",
      } as Record<string, string>,
      next: { revalidate },
    });

    return await response.json();
  } catch (error) {
    throw new Error(`API ERROR ${error}`);
  }
}
