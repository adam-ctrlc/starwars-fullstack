import PageShell from "../components/PageShell";
import PaginatedList from "../components/PaginatedList";

export default async function PeoplePage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");

  return (
    <PageShell
      title="People Dossiers"
      subtitle="Biometric files harvested from the galactic archive."
    >
      <PaginatedList endpoint="/api/v1/people" page={page} basePath="/people" />
    </PageShell>
  );
}
