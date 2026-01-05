import PageShell from "../components/PageShell";
import SkeletonGrid from "../components/SkeletonGrid";

export default function Loading() {
  return (
    <PageShell title="Organizations" subtitle="Loading organizations...">
      <SkeletonGrid items={6} />
    </PageShell>
  );
}
