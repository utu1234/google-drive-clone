// src/components/FileUploadModal.jsx
import React, { useState } from "react";
import axios from "../utils/api";

export default function FileUploadModal({ folderId, onUpload }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folderId", folderId);

    try {
      const res = await axios.post("/file/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      onUpload(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4 border rounded bg-white">
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button
        onClick={handleUpload}
        className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
      >
        Upload
      </button>
    </div>
  );
}
