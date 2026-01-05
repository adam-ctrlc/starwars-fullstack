"use client";

import useSWR from "swr";
import DataGrid from "./DataGrid";
import Pagination from "./Pagination";
import SkeletonGrid from "./SkeletonGrid";
import { fetcher } from "../lib/fetcher";

export default function PaginatedList({ endpoint, page, basePath }) {
  const { data, error } = useSWR(
    `${endpoint}?page=${page}&limit=20`,
    fetcher
  );

  if (error) {
    return (
      <p className="text-sm text-rose-200">
        Failed to load data. Please try again.
      </p>
    );
  }

  if (!data) {
    return <SkeletonGrid items={6} />;
  }

  const totalPages = Math.ceil((data.count ?? 0) / (data.limit ?? 20));

  return (
    <div className="space-y-8">
      <DataGrid items={data.results} fields={[]} />
      {totalPages > 1 ? (
        <Pagination basePath={basePath} page={page} totalPages={totalPages} />
      ) : null}
    </div>
  );
}
