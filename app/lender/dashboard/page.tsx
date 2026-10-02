export default function LenderDashboard() {
  const dummyDeals = [
    { id: 1, borrower: "John Doe", loanType: "Personal Loan", amount: "€10,000", status: "Pending Review" },
    { id: 2, borrower: "Acme Ltd", loanType: "Business Loan", amount: "€50,000", status: "Active" },
  ];

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Lender Dashboard</h1>
      <p className="mb-8">Your current loan offers:</p>
      <div className="grid gap-6">
        {dummyDeals.map((deal) => (
          <div key={deal.id} className="border rounded-lg p-4 shadow-sm">
            <h2 className="text-xl font-semibold">{deal.loanType}</h2>
            <p>Borrower: {deal.borrower}</p>
            <p>Amount: {deal.amount}</p>
            <p>Status: {deal.status}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
