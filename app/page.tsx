"use client";

import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string; street: string; suite: string; zipcode: string };
};

export default function Page() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  if (selectedUserId)
    return (
      <UserAbout id={selectedUserId} goBack={() => setSelectedUserId(null)} />
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {users.map((user) => (
        <div
          key={user.id}
          onClick={() => setSelectedUserId(user.id)}
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg cursor-pointer transition"
        >
          <h2 className="font-bold text-lg">{user.name}</h2>
        </div>
      ))}
    </div>
  );
}

export function UserAbout({ id, goBack }: { id: number; goBack: () => void }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <button onClick={goBack} className="mb-4 text-blue-500 underline">
        ← Back
      </button>
      <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>
      <p>
        <strong>Company:</strong> {user.company.name}
      </p>
      <p>
        <strong>Address:</strong> {user.address.suite}, {user.address.street},{" "}
        {user.address.city}, {user.address.zipcode}
      </p>
    </div>
  );
}
