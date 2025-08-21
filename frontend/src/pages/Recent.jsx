// src/pages/Recent.jsx
import { useEffect, useState } from "react";
import axios from "../utils/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import FileItem from "../components/FileItem";

export default function Recent() {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const fetchRecent = async () => {
      const res = await axios.get("/file/recent");
      setFiles(res.data);
    };
    fetchRecent();
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-4">
        <Navbar />
        <h1 className="text-xl font-bold mb-4">Recent Files</h1>
        <div className="grid grid-cols-3 gap-4">
          {files.map((file) => (
            <FileItem key={file.id} file={file} onDownload={() => window.open(file.downloadUrl)} />
          ))}
        </div>
      </div>
    </div>
  );
}
