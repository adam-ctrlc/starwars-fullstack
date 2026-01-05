import PageShell from "../components/PageShell";
import PaginatedList from "../components/PaginatedList";

export default async function DroidsPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");

  return (
    <PageShell title="Droids" subtitle="Mechanical units in the databank.">
      <PaginatedList endpoint="/api/v1/droids" page={page} basePath="/droids" />
    </PageShell>
  );
}
