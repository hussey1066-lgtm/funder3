export default function AftercareDetail({ params }: any) {
  const { id } = params;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Aftercare Service Listing {id}</h1>
      <p><strong>Name:</strong> Business Continuity Advisors</p>
      <p><strong>Specialty:</strong> Post-sale support</p>
      <p><strong>Description:</strong> Helping businesses and investors with compliance, integration, and ongoing support after transactions.</p>
    </main>
  );
}
