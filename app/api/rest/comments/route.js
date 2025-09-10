import { getCommentsByPost } from "@/app/lib/dataFetchers";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const postId = searchParams.get("postId");

  if (!postId) {
    return Response.json({ error: "Missing postId" }, { status: 400 });
  }

  try {
    const comments = await getCommentsByPost(postId);
    return Response.json(comments);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
