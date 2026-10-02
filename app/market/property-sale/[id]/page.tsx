export default function PropertySaleDetail({ params }: any) {
  const { id } = params;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Property Sale Listing {id}</h1>
      <p><strong>Location:</strong> Sydney CBD</p>
      <p><strong>Price:</strong> A$1,200,000</p>
      <p><strong>Description:</strong> Modern 2-bedroom apartment with harbour views.</p>
    </main>
  );
}
