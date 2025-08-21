// src/pages/FilePreview.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../utils/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function FilePreview() {
  const { id } = useParams();
  const [file, setFile] = useState(null);

  useEffect(() => {
    const fetchFile = async () => {
      const res = await axios.get(`/file/${id}`);
      setFile(res.data);
    };
    fetchFile();
  }, [id]);

  if (!file) return <div>Loading...</div>;

  const fileType = file.name.split(".").pop();

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-4">
        <Navbar />
        <h1 className="text-xl font-bold mb-4">{file.name}</h1>
        {fileType === "pdf" ? (
          <iframe src={file.downloadUrl} className="w-full h-[80vh]" />
        ) : fileType === "jpg" || fileType === "png" || fileType === "jpeg" ? (
          <img src={file.downloadUrl} alt={file.name} />
        ) : (
          <a href={file.downloadUrl} target="_blank" className="text-blue-500">
            Download to view
          </a>
        )}
      </div>
    </div>
  );
}
