// src/pages/Trash.jsx
import { useEffect, useState } from "react";
import axios from "../utils/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import FileItem from "../components/FileItem";

export default function Trash() {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const fetchTrash = async () => {
      const res = await axios.get("/file/trash");
      setFiles(res.data);
    };
    fetchTrash();
  }, []);

  const handleRestore = async (fileId) => {
    await axios.post(`/file/restore/${fileId}`);
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-4">
        <Navbar />
        <h1 className="text-xl font-bold mb-4">Trash</h1>
        <div className="grid grid-cols-3 gap-4">
          {files.map((file) => (
            <div key={file.id}>
              <FileItem file={file} onDownload={() => window.open(file.downloadUrl)} />
              <button
                className="bg-green-500 text-white px-2 py-1 mt-1 rounded"
                onClick={() => handleRestore(file.id)}
              >
                Restore
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
