"use client";

import { useState, useRef } from "react";

export default function DocumentUpload({ onUpload }) {
  const [files, setFiles] = useState([]);
  const dropRef = useRef(null);

  const handleFiles = (selected) => {
    const arr = Array.from(selected);
    setFiles(arr);

    if (onUpload) {
      onUpload(arr);
    }
  };

  const handleInputChange = (e) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const dropped = e.dataTransfer.files;
    if (dropped.length > 0) {
      handleFiles(dropped);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="space-y-6">
      {/* Upload Box */}
      <div
        ref={dropRef}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="border-2 border-dashed border-gray-300 rounded-xl p-10 text-center cursor-pointer bg-gray-50 hover:bg-gray-100 transition"
      >
        <p className="text-gray-700 mb-4">Drag & drop documents here</p>

        <p className="text-gray-500 text-sm mb-6">or</p>

        <label className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl cursor-pointer">
          Select Files
          <input
            type="file"
            multiple
            className="hidden"
            onChange={handleInputChange}
          />
        </label>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="border rounded-xl p-6 bg-white shadow-sm">
          <h3 className="text-xl font-semibold mb-4">Selected Documents</h3>

          <ul className="space-y-2 text-gray-700">
            {files.map((file, index) => (
              <li key={index} className="flex justify-between items-center">
                <span>{file.name}</span>
                <span className="text-gray-500 text-sm">
                  {(file.size / 1024).toFixed(1)} KB
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
