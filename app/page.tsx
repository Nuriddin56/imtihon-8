"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: { street: string; suite: string; city: string; zipcode: string };
  company: { name: string; catchPhrase: string; bs: string };
}

export default function Page() {
  const [users, setUsers] = useState<User[]>([]);
  const searchParams = useSearchParams();
  const router = useRouter();
  const selectedId = searchParams.get("id");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const selectedUser = users.find((user) => user.id.toString() === selectedId);

  return (
    <div className="space-y-6">
      {/* User List */}
      <div className="space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            onClick={() => router.push(`/?id=${user.id}`)}
            className="p-4 bg-white rounded shadow hover:bg-blue-50 cursor-pointer transition"
          >
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
          </div>
        ))}
      </div>

      {/* About Section */}
      {selectedUser && (
        <div className="bg-white p-6 rounded shadow mt-6 transition-all duration-200">
          <h2 className="text-2xl font-bold mb-2">{selectedUser.name}</h2>
          <p>
            <strong>Username:</strong> {selectedUser.username}
          </p>
          <p>
            <strong>Email:</strong> {selectedUser.email}
          </p>
          <p>
            <strong>Phone:</strong> {selectedUser.phone}
          </p>
          <p>
            <strong>Website:</strong> {selectedUser.website}
          </p>
          <p>
            <strong>Address:</strong> {selectedUser.address.street},{" "}
            {selectedUser.address.suite}, {selectedUser.address.city},{" "}
            {selectedUser.address.zipcode}
          </p>
          <p>
            <strong>Company:</strong> {selectedUser.company.name} -{" "}
            {selectedUser.company.catchPhrase}
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
