import PageShell from "../components/PageShell";
import SkeletonGrid from "../components/SkeletonGrid";

export default function Loading() {
  return (
    <PageShell title="Locations" subtitle="Loading locations...">
      <SkeletonGrid items={6} />
    </PageShell>
  );
}
