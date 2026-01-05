import PageShell from "../components/PageShell";
import PaginatedList from "../components/PaginatedList";

export default async function SpeciesPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");

  return (
    <PageShell title="Species" subtitle="Sentient species from the databank.">
      <PaginatedList endpoint="/api/v1/species" page={page} basePath="/species" />
    </PageShell>
  );
}
