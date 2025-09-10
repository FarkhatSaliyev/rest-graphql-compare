// app/lib/dataFetchers.js

const BASE_URL = "https://jsonplaceholder.typicode.com";

/**
 * Fetch all users
 */
export async function getUsers() {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

/**
 * Fetch a single user by ID
 */
export async function getUser(id) {
  const res = await fetch(`${BASE_URL}/users/${id}`);
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}

/**
 * Fetch posts for a given user
 */
export async function getPostsByUser(userId) {
  const res = await fetch(`${BASE_URL}/posts?userId=${userId}`);
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

/**
 * Fetch comments for a given post
 */
export async function getCommentsByPost(postId) {
  const res = await fetch(`${BASE_URL}/comments?postId=${postId}`);
  if (!res.ok) throw new Error("Failed to fetch comments");
  return res.json();
}
