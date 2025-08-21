// src/components/ShareModal.jsx
import React, { useState } from "react";
import axios from "../utils/api";

export default function ShareModal({ fileId, onClose }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("viewer");

  const handleShare = async () => {
    try {
      await axios.post(`/file/share/${fileId}`, { email, role });
      alert("File shared successfully!");
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4 border rounded bg-white">
      <input
        type="email"
        placeholder="User email"
        className="border p-1 w-full mb-2"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <select
        className="border p-1 w-full mb-2"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="viewer">Viewer</option>
        <option value="editor">Editor</option>
      </select>
      <button
        className="bg-blue-500 text-white px-3 py-1 rounded"
        onClick={handleShare}
      >
        Share
      </button>
    </div>
  );
}
