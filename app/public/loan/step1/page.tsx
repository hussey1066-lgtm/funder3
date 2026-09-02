export default function LoanStep1() {
  return (
    <main className="max-w-3xl mx-auto py-20 px-6 space-y-10">
      <h1 className="text-4xl font-bold">Loan Application — Step 1</h1>
      <p className="text-gray-600 text-lg">Select your loan type and basic details.</p>

      <form action="/public/loan/step2">
        <label className="block mb-6">
          <span className="text-lg font-medium">Loan Type</span>
          <select name="loanType" className="mt-2 p-3 border rounded w-full">
            <option value="personal">Personal Loan</option>
            <option value="business">Business Loan</option>
            <option value="property">Property Loan</option>
          </select>
        </label>

        <label className="block mb-6">
          <span className="text-lg font-medium">Loan Amount Needed</span>
          <input
            name="amount"
            type="text"
            className="mt-2 p-3 border rounded w-full"
            placeholder="e.g. £25,000"
          />
        </label>

        <button className="px-6 py-3 bg-black text-white rounded">Next</button>
      </form>
    </main>
  );
}
