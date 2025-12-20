function UserDetails({ user }) {
  if (!user) {
    return (
      <div>
        <h2>UserDetails</h2>
        <p>Selectează un utilizator ca să vezi detaliile.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>UserDetails</h2>
      <p>
        <b>ID:</b> {user.id}
      </p>
      <p>
        <b>Nume:</b> {user.name}
      </p>
      <p>
        <b>Tip:</b> {user.type}
      </p>
    </div>
  );
}

export default UserDetails;
