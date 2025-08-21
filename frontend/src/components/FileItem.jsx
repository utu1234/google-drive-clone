// src/components/FileItem.jsx
import React from "react";
import { formatBytes, formatDate } from "../utils/helpers";

export default function FileItem({ file, onDownload }) {
  return (
    <div className="p-4 border rounded flex justify-between items-center hover:bg-gray-100">
      <div>
        <div className="text-gray-700">{file.name}</div>
        <div className="text-sm text-gray-500">
          {formatBytes(file.size)} | {formatDate(file.createdAt)}
        </div>
      </div>
      <button
        className="bg-blue-500 text-white px-2 py-1 rounded"
        onClick={() => onDownload(file)}
      >
        Download
      </button>
    </div>
  );
}
