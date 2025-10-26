export default function Details({ user, onClose }) {
  return (
    <div className="details">
      <h2>User details</h2>
      <p>
        <strong>Name: </strong>
        {user.name}
      </p>
      <p>
        <strong>Age: </strong>
        {user.age}
      </p>
      <p>
        <strong>City: </strong>
        {user.city}
      </p>

      <button onClick={onClose}>Close</button>
    </div>
  );
}
