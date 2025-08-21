// src/pages/Settings.jsx
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "../utils/api";

export default function Settings() {
  const { user, login } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || "");

  const handleUpdate = async () => {
    const res = await axios.put("/user/profile", { name });
    login(localStorage.getItem("token"), res.data);
    alert("Profile updated!");
  };

  return (
    <div className="flex">
      <div className="flex-1 p-4">
        <h1 className="text-xl font-bold mb-4">Settings</h1>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded"
          />
          <button
            onClick={handleUpdate}
            className="bg-blue-500 text-white px-3 py-2 rounded"
          >
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
}
