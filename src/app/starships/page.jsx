import DataGrid from "../components/DataGrid";
import PageShell from "../components/PageShell";
import Pagination from "../components/Pagination";
import { getBaseUrl } from "../lib/getBaseUrl";

async function getStarships(page) {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/v1/starships?page=${page}&limit=20`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error("Failed to load starships data.");
  }

  return res.json();
}

const fields = [];

export default async function StarshipsPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");
  const data = await getStarships(page);
  const totalPages = Math.ceil((data.count ?? 0) / (data.limit ?? 20));

  return (
    <PageShell
      title="Vehicles"
      subtitle="Land and air vehicles from the databank."
    >
      <DataGrid items={data.results} fields={fields} />
      {totalPages > 1 ? (
        <Pagination basePath="/starships" page={page} totalPages={totalPages} />
      ) : null}
    </PageShell>
  );
}
