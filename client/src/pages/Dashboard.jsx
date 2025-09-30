import React, { useContext } from "react";
import NotesApp from "../components/NotesApp";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  return (
    <div className="max-w-6xl mx-auto mt-8">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Notes — {user?.name}</h1>
        <div>
          <button onClick={logout} className="px-3 py-1 border rounded">
            Logout
          </button>
        </div>
      </header>
      <NotesApp />
    </div>
  );
}
