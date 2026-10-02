export default function PropertyRentDetail({ params }: any) {
  const { id } = params;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Property Rent Listing {id}</h1>
      <p><strong>Location:</strong> Melbourne Docklands</p>
      <p><strong>Rent:</strong> A$650/week</p>
      <p><strong>Description:</strong> Spacious 1-bedroom apartment close to transport and amenities.</p>
    </main>
  );
}
