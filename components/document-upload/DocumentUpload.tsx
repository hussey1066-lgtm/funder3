"use client";

import { useState, useRef } from "react";

// ✅ Define props type
type DocumentUploadProps = {
  onUpload: (files: File[]) => void;
};

export default function DocumentUpload({ onUpload }: DocumentUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const dropRef = useRef<HTMLDivElement | null>(null);

  const handleFiles = (newFiles: FileList) => {
    const fileArray = Array.from(newFiles);
    setFiles((prev) => [...prev, ...fileArray]);
    onUpload(fileArray);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  return (
    <div
      ref={dropRef}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="border-2 border-dashed border-gray-400 rounded-xl p-10 text-center cursor-pointer"
    >
      <p className="text-gray-600 mb-4">Drag & drop documents here or click to upload</p>
      <input
        type="file"
        multiple
        onChange={handleChange}
        className="hidden"
        id="fileInput"
      />
      <label
        htmlFor="fileInput"
        className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition cursor-pointer"
      >
        Select Files
      </label>

      {/* File list */}
      {files.length > 0 && (
        <ul className="mt-6 space-y-2 text-left">
          {files.map((file, idx) => (
            <li key={idx} className="text-gray-800">
              {file.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
