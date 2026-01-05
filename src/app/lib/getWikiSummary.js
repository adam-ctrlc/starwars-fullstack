import { getBaseUrl } from "./getBaseUrl";

export async function getWikiSummary(title) {
  if (!title) {
    return null;
  }

  const baseUrl = await getBaseUrl();
  const res = await fetch(
    `${baseUrl}/api/v1/wiki/summary?title=${encodeURIComponent(title)}`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    return null;
  }

  return res.json();
}
