export default function AdminUsers({ users }) {
  return (
    <div style={{ marginTop: 20 }}>
      <h2>Admini</h2>

      {users.length === 0 ? (
        <p>Nu există admini.</p>
      ) : (
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              <b>{u.name}</b> (type: {u.type})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
