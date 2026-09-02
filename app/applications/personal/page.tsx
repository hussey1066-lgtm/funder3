
export default function PersonalLoanHome() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl mb-4">Personal Loan Application</h1>
      <p className="mb-6">Start your personal loan application below.</p>

      <a
        href="/applications/personal/step-1"
        className="px-6 py-3 bg-white text-black rounded"
      >
        begin application
      </a>
    </div>
  );
}
