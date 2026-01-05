import PageShell from "../components/PageShell";
import PaginatedList from "../components/PaginatedList";

export default async function CreaturesPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");

  return (
    <PageShell
      title="Creatures"
      subtitle="Beasts and fauna from the galactic databank."
    >
      <PaginatedList
        endpoint="/api/v1/creatures"
        page={page}
        basePath="/creatures"
      />
    </PageShell>
  );
}
