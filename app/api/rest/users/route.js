import { getUsers } from "@/app/lib/dataFetchers";

export async function GET() {
  try {
    const users = await getUsers();
    return Response.json(users);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
