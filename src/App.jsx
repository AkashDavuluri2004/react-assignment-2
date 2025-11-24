import { useState } from "react";
import UserList from "./components/UserList";
import UserPosts from "./components/UserPosts";

export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div style={{ width: "600px", margin: "auto", padding: "20px" }}>
      {!selectedUser ? (
        <UserList onUserSelect={setSelectedUser} />
      ) : (
        <UserPosts user={selectedUser} onBack={() => setSelectedUser(null)} />
      )}
    </div>
  );
}
