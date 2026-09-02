"use client";
"use client";



import { useState } from "react";

export default function BusinessDocumentsUploadPage() {
  const [files, setFiles] = useState<File[]>([]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    setFiles(selected);
  };

  const submitDocuments = () => {
    alert("documents uploaded");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "50px 20px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "20px",
          textAlign: "center",
          textTransform: "lowercase",
        }}
      >
        upload business documents
      </h1>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "40px",
          textAlign: "center",
          maxWidth: "650px",
          marginLeft: "auto",
          marginRight: "auto",
          textTransform: "lowercase",
        }}
      >
        upload financial statements, legal documents, operational files or any
        supporting materials for your business listing, due diligence or broker review.
      </p>

      <div
        style={{
          maxWidth: "650px",
          margin: "0 auto",
          background: "#111",
          padding: "30px",
          borderRadius: "8px",
          border: "1px solid #333",
        }}
      >
        {/* upload */}
        <label
          style={{
            display: "block",
            fontSize: "15px",
            marginBottom: "10px",
            textTransform: "lowercase",
          }}
        >
          select documents
        </label>

        <input
          type="file"
          multiple
          onChange={handleUpload}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "25px",
            background: "#000",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
          }}
        />

        {/* file list */}
        {files.length > 0 && (
          <ul
            style={{
              listStyle: "disc",
              paddingLeft: "20px",
              marginBottom: "25px",
              fontSize: "14px",
              textTransform: "lowercase",
            }}
          >
            {files.map((file, index) => (
              <li key={index}>{file.name}</li>
            ))}
          </ul>
        )}

        {/* submit */}
        <button
          onClick={submitDocuments}
          style={{
            width: "100%",
            padding: "14px",
            background: "#222",
            border: "1px solid #444",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "16px",
            marginBottom: "12px",
          }}
        >
          upload documents
        </button>

        {/* back */}
        <a
          href="/business-market/dashboard"
          style={{
            display: "block",
            width: "100%",
            padding: "12px",
            background: "#111",
            border: "1px solid #333",
            borderRadius: "6px",
            color: "white",
            textAlign: "center",
            textDecoration: "none",
            cursor: "pointer",
            textTransform: "lowercase",
            fontSize: "14px",
          }}
        >
          go back
        </a>
      </div>

      <p
        style={{
          marginTop: "50px",
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.8,
          textTransform: "lowercase",
        }}
      >
        if you need help, message or call us anytime.
      </p>
    </div>
  );
}
