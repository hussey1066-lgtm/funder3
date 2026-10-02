export default function ProfessionalServiceDetail({ params }: any) {
  const { id } = params;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Professional Service Listing {id}</h1>
      <p><strong>Name:</strong> Murcia Legal Advisors</p>
      <p><strong>Specialty:</strong> Corporate Law</p>
      <p><strong>Terms:</strong> Hourly billing</p>
      <p><strong>Description:</strong> Experienced legal team specializing in corporate contracts, compliance, and mergers.</p>
    </main>
  );
}
