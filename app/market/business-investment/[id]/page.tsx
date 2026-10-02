export default function BusinessInvestmentDetail({ params }: any) {
  const { id } = params;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Business Investment Listing {id}</h1>
      <p><strong>Name:</strong> TechStart Murcia</p>
      <p><strong>Sector:</strong> Technology</p>
      <p><strong>Investment Need:</strong> €200,000</p>
      <p><strong>Description:</strong> Early-stage startup developing AI solutions for logistics.</p>
    </main>
  );
}
