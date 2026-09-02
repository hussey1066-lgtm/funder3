"use client";
"use client";



import { useState } from "react";

export default function BuyerStep4() {
  const [idDocs, setIdDocs] = useState<File[]>([]);
  const [financials, setFinancials] = useState<File[]>([]);
  const [proofOfFunds, setProofOfFunds] = useState<File[]>([]);

  const handleIdDocs = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []) as File[];
    setIdDocs([...idDocs, ...files]);
  };

  const handleFinancials = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []) as File[];
    setFinancials([...financials, ...files]);
  };

  const handleProofOfFunds = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []) as File[];
    setProofOfFunds([...proofOfFunds, ...files]);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="font-medium">ID Documents</label>
        <input type="file" multiple onChange={handleIdDocs} />
      </div>

      <div>
        <label className="font-medium">Financial Statements</label>
        <input type="file" multiple onChange={handleFinancials} />
      </div>

      <div>
        <label className="font-medium">Proof of Funds</label>
        <input type="file" multiple onChange={handleProofOfFunds} />
      </div>
    </div>
  );
}
