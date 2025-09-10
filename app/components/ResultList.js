
export default function ResultList({ user }) {
    if (!user) return <p>No data yet.</p>;
  
    return (
      <div style={{ marginTop: "1rem" }}>
        <h3>User: {user.name}</h3>
        {user.posts?.map((post) => (
          <div key={post.id} style={{ marginBottom: "1rem" }}>
            <h4>📝 {post.title}</h4>
            <ul>
              {post.comments?.map((c) => (
                <li key={c.id}>
                  <strong>{c.name}:</strong> {c.body}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
  