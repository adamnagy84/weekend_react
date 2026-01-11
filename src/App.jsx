import "./App.css";
import { useState, useEffect } from "react";
import RenderCard from "./components/RenderCard";
import UserList from "./components/UserList";
import Parent from "./components/Parent";

const API_URL = "https://randomuser.me/api/?results=10";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sorted, setSorted] = useState("none");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await fetch(API_URL);
        if (!res.ok) {
          throw new Error("Fetch failed");
        }
        const data = await res.json();
        setUsers(data.results);
      } catch (error) {
        console.error(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const sortedUsers = [...users].sort((a, b) => {
    const nameA = a.name.first;
    const nameB = b.name.first;

    if (sorted === "asc") {
      return nameA.localeCompare(nameB);
    } else if (sorted === "desc") {
      return nameB.localeCompare(nameA);
    } else {
      return users;
    }
  });

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      {users.map((user, i) => (
        <RenderCard user={user} key={i} />
      ))}
      <UserList users={sortedUsers} />
      <button onClick={() => setSorted("asc")}>Ascending</button>
      <button onClick={() => setSorted("desc")}>Descending</button>
      <button onClick={() => setSorted("none")}>Reset</button>
      <Parent />
    </div>
  );
}

export default App;
