"use client";
"use client";
"use client";



import { useState } from "react";

export default function SellOnboardingStep4() {
  const [images, setImages] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  const [documents, setDocuments] = useState<File[]>([]);

  const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []) as File[];
    setImages([...images, ...files]);
  };

  const handleVideos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []) as File[];
    setVideos([...videos, ...files]);
  };

  const handleDocuments = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []) as File[];
    setDocuments([...documents, ...files]);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="font-medium">Upload Images</label>
        <input type="file" multiple onChange={handleImages} />
      </div>

      <div>
        <label className="font-medium">Upload Videos</label>
        <input type="file" multiple onChange={handleVideos} />
      </div>

      <div>
        <label className="font-medium">Upload Documents</label>
        <input type="file" multiple onChange={handleDocuments} />
      </div>
    </div>
  );
}
