import DataGrid from "../components/DataGrid";
import PageShell from "../components/PageShell";
import Pagination from "../components/Pagination";
import { getBaseUrl } from "../lib/getBaseUrl";

async function getPlanets(page) {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/v1/planets?page=${page}&limit=20`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error("Failed to load planets data.");
  }

  return res.json();
}

const fields = [];

export default async function PlanetsPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");
  const data = await getPlanets(page);
  const totalPages = Math.ceil((data.count ?? 0) / (data.limit ?? 20));

  return (
    <PageShell
      title="Locations"
      subtitle="Notable worlds and regions from the databank."
    >
      <DataGrid items={data.results} fields={fields} />
      {totalPages > 1 ? (
        <Pagination basePath="/planets" page={page} totalPages={totalPages} />
      ) : null}
    </PageShell>
  );
}
