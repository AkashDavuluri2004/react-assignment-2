import { useEffect, useState } from "react";
import Loader from "./Loader";

export default function UserList({ onUserSelect }) {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("name-asc");

 
  function highlight(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    return text.replace(regex, "<mark>$1</mark>");
  }

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch users.");
        const data = await res.json();

        setUsers(data);
        setFiltered(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();

    let updated = users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
    );

  
    if (sortType === "name-asc") {
      updated = [...updated].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortType === "name-desc") {
      updated = [...updated].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortType === "email-asc") {
      updated = [...updated].sort((a, b) => a.email.localeCompare(b.email));
    }

    setFiltered(updated);
  }, [search, users, sortType]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <h2>Users</h2>

    
      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", width: "100%", padding: "8px" }}
      />

      <select
        value={sortType}
        onChange={(e) => setSortType(e.target.value)}
        style={{ marginBottom: "10px", padding: "8px" }}
      >
        <option value="name-asc">Name (A–Z)</option>
        <option value="name-desc">Name (Z–A)</option>
        <option value="email-asc">Email (A–Z)</option>
      </select>

      
      {filtered.length === 0 && (
        <div
          style={{
            marginTop: "10px",
            fontStyle: "italic",
            color: "#555",
            padding: "5px",
          }}
        >
           No users found
        </div>
      )}

    
      <ul>
        {filtered.map((user) => (
          <li
            key={user.id}
            onClick={() => onUserSelect(user)}
            style={{ cursor: "pointer", margin: "7px 0" }}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: highlight(user.name, search),
              }}
            />
            {" — "}
            <small
              dangerouslySetInnerHTML={{
                __html: highlight(user.email, search),
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
