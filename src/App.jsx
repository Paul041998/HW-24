import { useState } from "react";
import UserList from "./componets/UserList";
import Details from "./componets/Details";
import "./App.css";

export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  const users = [
    { id: 1, name: "John", age: 29, city: "Los Angeles" },
    { id: 2, name: "Aaron", age: 35, city: "New York" },
    { id: 3, name: "Taylor", age: 24, city: "Chicago" },
  ];

  return (
    <div className="app">
      <h1>Users list</h1>
      <UserList users={users} onSelect={setSelectedUser} />
      {selectedUser ? (
        <Details user={selectedUser} onClose={() => setSelectedUser(null)} />
      ) : (
        <p className="placeholder">Chose user to show details</p>
      )}
    </div>
  );
}
