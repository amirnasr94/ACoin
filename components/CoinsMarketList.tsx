import { fetcher } from "@/actions/fetcher";
import Pagination from "./Pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";

type SearchParams = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
const perPage = 10;

export default async function CoinsMarketList({ searchParams }: SearchParams) {
  const { page } = await searchParams;

  const currentPage = Number(page) || 1;

  const data = await fetcher<CoinMarketData[]>("coins/markets", {
    vs_currency: "usd",
    per_page: perPage,
    page: currentPage,
  });

  return (
    <section className="mt-16 space-y-5">
      <h2 className="text-4xl font-semibold">All Coins Market</h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Rank</TableHead>
            <TableHead>Token</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>24h Change</TableHead>
            <TableHead>Market Cap</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.map((coin) => (
            <TableRow key={coin.id}>
              <TableCell>#{coin.market_cap_rank}</TableCell>
              <TableCell>
                <div className="flex items-center gap-x-1.5">
                  <Image
                    src={coin.image}
                    width={35}
                    height={35}
                    alt={coin.name}
                  />
                  <div className="flex flex-col">
                    <span className="font-black">{coin.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {coin.symbol}
                    </span>
                  </div>
                </div>
              </TableCell>
              <TableCell>{formatCurrency(coin.price_change_24h)}</TableCell>
              <TableCell>
                {formatCurrency(coin.market_cap_change_24h)}
              </TableCell>
              <TableCell>{formatCurrency(coin.market_cap)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pagination />
    </section>
  );
}
