import PageShell from "../components/PageShell";
import SkeletonGrid from "../components/SkeletonGrid";

export default function Loading() {
  return (
    <PageShell title="Droids" subtitle="Loading droids...">
      <SkeletonGrid items={6} />
    </PageShell>
  );
}
