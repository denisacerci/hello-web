import { useEffect, useState } from "react";
import UserList from "./components/UserList";
import UserDetails from "./components/UserDetails";
import AdminUsers from "./components/AdminUsers";
import RegularUsers from "./components/RegularUsers";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleSelectUser = (userId) => {
    setSelectedUserId(userId);
  };

  const selectedUser = users.find((u) => u.id === selectedUserId) || null;

  return (
    <div style={{ padding: "30px" }}>
      <h1>Seminar 11 – Select + UserDetails</h1>

      <div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>
        <UserList
          users={users}
          selectedUserId={selectedUserId}
          onSelectUser={handleSelectUser}
        />

        <UserDetails user={selectedUser} />
      </div>
    </div>
  );
}

export default App;
