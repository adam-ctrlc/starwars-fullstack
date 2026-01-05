import { NextResponse } from "next/server";
import { DATABANK_BASE_URL } from "../config";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (!query) {
    return NextResponse.json(
      { error: "Query parameter 'q' is required." },
      { status: 400 }
    );
  }

  const endpoint = (path) =>
    `${DATABANK_BASE_URL}/${path}?limit=12&search=${encodeURIComponent(query)}`;

  const [peopleRes, filmsRes, planetsRes, starshipsRes] = await Promise.all([
    fetch(endpoint("characters"), { next: { revalidate: 300 } }),
    fetch(endpoint("organizations"), { next: { revalidate: 300 } }),
    fetch(endpoint("locations"), { next: { revalidate: 300 } }),
    fetch(endpoint("vehicles"), { next: { revalidate: 300 } }),
  ]);

  const [people, films, planets, starships] = await Promise.all([
    peopleRes.ok ? peopleRes.json() : null,
    filmsRes.ok ? filmsRes.json() : null,
    planetsRes.ok ? planetsRes.json() : null,
    starshipsRes.ok ? starshipsRes.json() : null,
  ]);

  const normalize = (payload) =>
    (payload?.data ?? []).slice(0, 5).map((item) => ({
      id: item._id,
      name: item.name ?? item.title,
      description: item.description,
      thumbnail: item.image,
    }));

  return NextResponse.json({
    query,
    results: {
      people: normalize(people),
      films: normalize(films),
      planets: normalize(planets),
      starships: normalize(starships),
    },
  });
}
