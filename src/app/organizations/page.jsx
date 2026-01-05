import PageShell from "../components/PageShell";
import PaginatedList from "../components/PaginatedList";

export default async function OrganizationsPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");

  return (
    <PageShell title="Organizations" subtitle="Factions and orders of the galaxy.">
      <PaginatedList
        endpoint="/api/v1/organizations"
        page={page}
        basePath="/organizations"
      />
    </PageShell>
  );
}
