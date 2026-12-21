"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";
import { useCallback } from "react";

export default function Pagination() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const path = usePathname();

  const currentPage = Number(searchParams.get("page")) || 1;

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams],
  );

  function handlePaginate(type: "NEXT" | "PREV") {
    if (type === "NEXT") {
      router.push(
        path + "?" + createQueryString("page", (currentPage + 1).toString()),
      );
    } else if (type === "PREV") {
      if (currentPage < 3) {
        router.push(path);
        return;
      }
      router.push(
        path + "?" + createQueryString("page", (currentPage - 1).toString()),
      );
    }
  }
  return (
    <div className="flex items-center gap-x-2">
      <Button className='w-36' onClick={() => handlePaginate("NEXT")}>Next</Button>
      <span>page: {currentPage}</span>
      <Button className='w-36' onClick={() => handlePaginate("PREV")}>Previos</Button>
    </div>
  );
}
