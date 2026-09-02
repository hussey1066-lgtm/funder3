


export default function BuyerSupportBillingHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Billing & Payments Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Learn how subscriptions, invoices, and payment methods work for buyers.
        </p>
      </section>

      {/* Subscription Info */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Understanding Your Subscription</h2>

        <p className="text-gray-700">
          Buyer Premium gives you access to enhanced search tools, priority messaging,
          and exclusive listings. Subscriptions renew automatically each month.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>You can cancel anytime from the Billing page.</li>
          <li>Your plan remains active until the end of the billing cycle.</li>
          <li>Invoices are generated automatically after each renewal.</li>
        </ul>
      </section>

      {/* Payment Methods */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Managing Payment Methods</h2>

        <p className="text-gray-700">
          You can update your card details at any time. Only one active payment method
          is supported per buyer account.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Go to <strong>Buyer Dashboard → Billing</strong> to update your card.</li>
          <li>Ensure your card has sufficient funds before renewal.</li>
          <li>Expired cards will cause subscription interruptions.</li>
        </ul>
      </section>

      {/* Invoices */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Invoices & Receipts</h2>

        <p className="text-gray-700">
          All invoices are stored in your Billing page and can be downloaded anytime.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Invoices include VAT and full payment breakdown.</li>
          <li>Download invoices directly from your Billing history.</li>
          <li>If an invoice is missing, contact support.</li>
        </ul>
      </section>

      {/* Troubleshooting */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting Billing Issues</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>Payment failed:</strong>  
            Check your card details or try another payment method.
          </li>
          <li>
            <strong>Subscription canceled unexpectedly:</strong>  
            Your payment method may have expired or been declined.
          </li>
          <li>
            <strong>I was charged incorrectly:</strong>  
            Contact support with your invoice ID for review.
          </li>
          <li>
            <strong>I need a VAT correction:</strong>  
            Support can update your billing information manually.
          </li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our billing team can help with subscription issues, payment errors, or invoice corrections.
        </p>

        <a
          href="/buyer/support/contact"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Contact Support
        </a>
      </section>

      <a
        href="/buyer/support"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Support Center
      </a>
    </main>
  );
}
