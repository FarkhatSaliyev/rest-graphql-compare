# REST vs GraphQL Demo

This project is a minimal **Next.js app** that compares fetching nested data using **REST** vs **GraphQL**.

We use [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock API (users, posts, comments).  
The UI shows side-by-side results when querying:

- A **User**  
- Their **Posts**  
- Each post’s **Comments**

---

## 🚀 Tech Stack
- **Next.js (App Router)** — frontend + API routes
- **GraphQL Yoga** — lightweight GraphQL server
- **JSONPlaceholder** — mock data source

---

## ⚡️ How It Works

### REST Flow (Naïve)
1. GET `/api/rest/users/1` → fetch user  
2. GET `/api/rest/posts?userId=1` → fetch user’s posts  
3. For each post (10 total), GET `/api/rest/comments?postId=...`

**Total requests = 12**  
- 1 (user) + 1 (posts) + 10 (comments)  

That’s why you see **Requests: 12** in the UI.

---

### GraphQL Flow
- Client sends **1 POST request** to `/api/graphql` with a nested query:  
  ```graphql
  query {
    user(id: 1) {
      id
      name
      posts {
        id
        title
        comments {
          id
          name
        }
      }
    }
  }

### To run project locally

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.