// src/components/Navbar.jsx
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="font-bold text-lg">Google Drive Clone</div>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span>{user.name}</span>
            <button
              className="bg-red-500 px-3 py-1 rounded"
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <span>Not logged in</span>
        )}
      </div>
    </nav>
  );
}
