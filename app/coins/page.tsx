import CoinsMarketList from "@/components/CoinsMarketList";
import { Suspense } from "react";

type SearchParams = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function page({ searchParams }: SearchParams) {
  return (
    <div>
      <Suspense fallback={<div>Loading Coin Market List...</div>}>
        <CoinsMarketList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
