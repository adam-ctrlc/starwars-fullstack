import DataGrid from "../components/DataGrid";
import PageShell from "../components/PageShell";
import Pagination from "../components/Pagination";
import { getBaseUrl } from "../lib/getBaseUrl";

async function getFilms(page) {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/v1/films?page=${page}&limit=20`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error("Failed to load films data.");
  }

  return res.json();
}

const fields = [];

export default async function FilmsPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");
  const data = await getFilms(page);
  const totalPages = Math.ceil((data.count ?? 0) / (data.limit ?? 20));

  return (
    <PageShell
      title="Organizations"
      subtitle="Orders, factions, and military groups from the databank."
    >
      <DataGrid items={data.results} fields={fields} />
      {totalPages > 1 ? (
        <Pagination basePath="/films" page={page} totalPages={totalPages} />
      ) : null}
    </PageShell>
  );
}
