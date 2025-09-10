import { getUser } from "@/app/lib/dataFetchers";

export async function GET(req, { params }) {
  try {
    const user = await getUser(params.id);
    return Response.json(user);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
