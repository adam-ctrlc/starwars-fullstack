import axios from "axios";
import { NextResponse } from "next/server";
import { DATABANK_BASE_URL } from "../config";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") ?? "1";
  const limit = searchParams.get("limit") ?? "20";
  let data = null;
  try {
    const res = await axios.get(
      `${DATABANK_BASE_URL}/vehicles?page=${page}&limit=${limit}`
    );
    data = res.data;
  } catch (error) {
    return NextResponse.json({ count: 0, results: [] }, { status: 502 });
  }

  const vehicles = (data.data ?? []).map((vehicle) => ({
    id: vehicle._id,
    name: vehicle.name,
    description: vehicle.description,
    thumbnail: vehicle.image,
  }));

  return NextResponse.json({
    count: data.info?.total ?? vehicles.length,
    page: data.info?.page ?? Number(page),
    limit: data.info?.limit ?? Number(limit),
    results: vehicles,
  });
}
