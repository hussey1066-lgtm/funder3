export default function BusinessSaleDetail({ params }: any) {
  const { id } = params;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Business Sale Listing {id}</h1>
      <p><strong>Name:</strong> Café Central</p>
      <p><strong>Location:</strong> Brisbane</p>
      <p><strong>Price:</strong> A$250,000</p>
      <p><strong>Description:</strong> Established café with loyal customer base and prime location.</p>
    </main>
  );
}
