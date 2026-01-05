import PageShell from "../components/PageShell";
import SkeletonGrid from "../components/SkeletonGrid";

export default function Loading() {
  return (
    <PageShell title="Creatures" subtitle="Loading creatures...">
      <SkeletonGrid items={6} />
    </PageShell>
  );
}
