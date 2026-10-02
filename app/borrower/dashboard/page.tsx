export default function BorrowerDashboard() {
  const dummyLoans = [
    { id: 1, type: "Personal Loan", status: "Pending Approval", amount: "€10,000" },
    { id: 2, type: "Business Loan", status: "Approved", amount: "€50,000" },
  ];

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Borrower Dashboard</h1>
      <p className="mb-8">Your current loan applications:</p>
      <div className="grid gap-6">
        {dummyLoans.map((loan) => (
          <div key={loan.id} className="border rounded-lg p-4 shadow-sm">
            <h2 className="text-xl font-semibold">{loan.type}</h2>
            <p>Amount: {loan.amount}</p>
            <p>Status: {loan.status}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
