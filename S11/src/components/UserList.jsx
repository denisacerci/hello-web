function UserList({ users, selectedUserId, onSelectUser }) {
  return (
    <div style={{ minWidth: "280px" }}>
      <h2>Utilizatori</h2>

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {users.map((u) => (
          <li key={u.id} style={{ marginBottom: "10px" }}>
            <button
              onClick={() => onSelectUser(u.id)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #444",
                cursor: "pointer",
                fontWeight: u.id === selectedUserId ? "700" : "400",
              }}
            >
              {u.name} ({u.type})
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
