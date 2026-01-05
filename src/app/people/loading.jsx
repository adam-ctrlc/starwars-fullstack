import PageShell from "../components/PageShell";
import SkeletonGrid from "../components/SkeletonGrid";

export default function Loading() {
  return (
    <PageShell title="People Dossiers" subtitle="Loading dossiers...">
      <SkeletonGrid items={6} />
    </PageShell>
  );
}
