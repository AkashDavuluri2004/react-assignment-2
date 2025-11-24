import { useEffect, useState } from "react";
import Loader from "./Loader";
// import ErrorMessage from "./ErrorMessage";

export default function UserPosts({ user, onBack }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`
        );
        if (!res.ok) throw new Error("Failed to fetch posts.");

        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, [user.id]);

  return (
    <div>
      <button onClick={onBack}>⬅ Back</button>
      <h2>Posts by {user.name}</h2>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      <ul>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: "10px" }}>
            <b>{post.title}</b>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
