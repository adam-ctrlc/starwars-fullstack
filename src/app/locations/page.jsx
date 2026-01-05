import PageShell from "../components/PageShell";
import PaginatedList from "../components/PaginatedList";

export default async function LocationsPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");

  return (
    <PageShell title="Locations" subtitle="Worlds and regions from the databank.">
      <PaginatedList
        endpoint="/api/v1/locations"
        page={page}
        basePath="/locations"
      />
    </PageShell>
  );
}
