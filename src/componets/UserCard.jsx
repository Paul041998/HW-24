export default function UserCard({ user, onClick }) {
  return (
    <div className="user-card " onClick={onClick}>
      <h2>{user.name}</h2>
    </div>
  );
}
