import ComparePanel from "./components/ComparePanel";
import { getUsers } from "./lib/dataFetchers";

export default async function Home() {
  const users = await getUsers();

  return (
    <main style={{ padding: "2rem" }}>
      <h1>REST vs GraphQL Demo</h1>
      <ComparePanel users={users} />
    </main>
  );
}
