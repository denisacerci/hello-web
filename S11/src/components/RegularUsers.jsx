export default function RegularUsers({ users }) {
  return (
    <div style={{ marginTop: 20 }}>
      <h2>Utilizatori regular</h2>

      {users.length === 0 ? (
        <p>Nu există utilizatori regular.</p>
      ) : (
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              {u.name} (type: {u.type})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
