import { getPostsByUser } from "@/app/lib/dataFetchers";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return Response.json({ error: "Missing userId" }, { status: 400 });
  }

  try {
    const posts = await getPostsByUser(userId);
    return Response.json(posts);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
