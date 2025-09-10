"use client";

import { useState } from "react";
import ResultList from "./ResultList";

export default function ComparePanel({ users }) {
  const [selectedUser, setSelectedUser] = useState("");
  const [restResult, setRestResult] = useState(null);
  const [gqlResult, setGqlResult] = useState(null);
  const [restMetrics, setRestMetrics] = useState(null);
  const [gqlMetrics, setGqlMetrics] = useState(null);

  async function runRestFlow() {
    if (!selectedUser) return;

    const start = performance.now();
    let requests = 0;

    // 1. Get user
    let userRes = await fetch(`/api/rest/users/${selectedUser}`);
    requests++;
    let user = await userRes.json();

    // 2. Get posts
    let postsRes = await fetch(`/api/rest/posts?userId=${selectedUser}`);
    requests++;
    let posts = await postsRes.json();

    // 3. For each post, get comments
    for (let post of posts) {
      let commentsRes = await fetch(`/api/rest/comments?postId=${post.id}`);
      requests++;
      post.comments = await commentsRes.json();
    }

    user.posts = posts;

    const end = performance.now();
    setRestResult(user);
    setRestMetrics({ requests, time: Math.round(end - start) });
  }

  async function runGraphqlFlow() {
    if (!selectedUser) return;

    const start = performance.now();
    let requests = 0;

    const query = `
      query($id: ID!) {
        user(id: $id) {
          id
          name
          posts {
            id
            title
            comments { id name body }
          }
        }
      }
    `;

    const res = await fetch("/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { id: selectedUser } }),
    });
    requests++;

    const json = await res.json();
    const user = json.data.user;

    const end = performance.now();
    setGqlResult(user);
    setGqlMetrics({ requests, time: Math.round(end - start) });
  }

  return (
    <div style={{ marginTop: "1rem" }}>
      <label>
        Pick a user:{" "}
        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="">-- choose --</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>
      </label>

      <div style={{ marginTop: "1rem" }}>
        <button onClick={runRestFlow}>Run REST</button>{" "}
        <button onClick={runGraphqlFlow}>Run GraphQL</button>
      </div>

      {/* Two-column layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
          marginTop: "2rem",
        }}
      >
        {/* REST Column */}
        <div>
          <h3>REST Results</h3>
          {restMetrics && (
            <p>
              Requests: {restMetrics.requests} | Time: {restMetrics.time} ms
            </p>
          )}
          <ResultList user={restResult} />
        </div>

        {/* GraphQL Column */}
        <div>
          <h3>GraphQL Results</h3>
          {gqlMetrics && (
            <p>
              Requests: {gqlMetrics.requests} | Time: {gqlMetrics.time} ms
            </p>
          )}
          <ResultList user={gqlResult} />
        </div>
      </div>
    </div>
  );
}
