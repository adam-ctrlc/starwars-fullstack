import PageShell from "../components/PageShell";
import PaginatedList from "../components/PaginatedList";

export default async function VehiclesPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");

  return (
    <PageShell title="Vehicles" subtitle="Ground and air vehicles from the databank.">
      <PaginatedList endpoint="/api/v1/vehicles" page={page} basePath="/vehicles" />
    </PageShell>
  );
}
