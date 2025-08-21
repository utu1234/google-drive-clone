// src/components/FolderItem.jsx
import React from "react";

export default function FolderItem({ folder, onClick }) {
  return (
    <div
      className="p-4 border rounded cursor-pointer hover:bg-gray-100"
      onClick={() => onClick(folder)}
    >
      <div className="text-yellow-500">📁</div>
      <div>{folder.name}</div>
    </div>
  );
}
