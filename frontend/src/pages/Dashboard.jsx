// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import api from "../utils/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import FolderItem from "../components/FolderItem";
import FileItem from "../components/FileItem";
import FileUploadModal from "../components/FileUploadModal";
import DashboardStats from "../components/DashboardStats";

export default function Dashboard() {
  const [folders, setFolders] = useState([]);
  const [files, setFiles] = useState([]);
  const [stats, setStats] = useState({ totalFiles: 0, totalStorage: 0, recentActivity: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Correct routes matching backend
        const folderRes = await api.get("/folders");
        setFolders(folderRes.data);

        const fileRes = await api.get("/files");
        setFiles(fileRes.data);

        const statsRes = await api.get("/users/stats");
        setStats(statsRes.data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, []);

  const handleFileUpload = (newFile) => {
    setFiles((prev) => [...prev, newFile]);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-4">
        <Navbar />

        {/* Usage stats */}
        <DashboardStats stats={stats} />

        {/* Folders */}
        <h2 className="mt-6 font-bold text-lg">Folders</h2>
        <div className="grid grid-cols-4 gap-4 mt-2">
          {folders.map((folder) => (
            <FolderItem key={folder.id} folder={folder} onClick={() => {}} />
          ))}
        </div>

        {/* Files */}
        <h2 className="mt-6 font-bold text-lg">Files</h2>
        <div className="grid grid-cols-3 gap-4 mt-2">
          {files.map((file) => (
            <FileItem
              key={file.id}
              file={file}
              onDownload={() => window.open(file.downloadUrl, "_blank")}
            />
          ))}
        </div>

        {/* File Upload */}
        <FileUploadModal folderId={null} onUpload={handleFileUpload} />
      </div>
    </div>
  );
}
