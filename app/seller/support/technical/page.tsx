


export default function SellerSupportTechnicalHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Technical Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Fix common technical issues related to listing uploads, browser compatibility, performance, and account syncing.
        </p>
      </section>

      {/* Browser Issues */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Browser Issues</h2>

        <p className="text-gray-700">
          Funder works best on modern browsers like Chrome, Safari, Firefox, and Edge.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Update your browser to the latest version.</li>
          <li>Clear cache and cookies if pages aren’t loading correctly.</li>
          <li>Disable extensions that may block scripts or uploads.</li>
          <li>Try using Incognito/Private mode to isolate issues.</li>
        </ul>
      </section>

      {/* Device Compatibility */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Device Compatibility</h2>

        <p className="text-gray-700">
          Funder is optimized for desktop, tablet, and mobile devices.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Ensure your device software is up to date.</li>
          <li>Try switching between Wi‑Fi and mobile data.</li>
          <li>Restart your device if pages freeze or behave unexpectedly.</li>
        </ul>
      </section>

      {/* Upload Problems */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Upload Problems</h2>

        <p className="text-gray-700">
          If images or documents fail to upload, it’s usually due to file size, format, or browser restrictions.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Use supported formats: JPG, PNG, PDF, XLSX.</li>
          <li>Try smaller file sizes for faster uploads.</li>
          <li>Disable ad‑blockers or privacy extensions.</li>
          <li>Upload one file at a time to avoid timeouts.</li>
        </ul>
      </section>

      {/* Performance Issues */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Performance Issues</h2>

        <p className="text-gray-700">
          Slow loading or lag can be caused by network or browser issues.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Check your internet speed or switch networks.</li>
          <li>Close unused tabs or applications.</li>
          <li>Disable VPNs that may slow down connections.</li>
          <li>Reload the page or restart your browser.</li>
        </ul>
      </section>

      {/* Account Sync Issues */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Account Sync Issues</h2>

        <p className="text-gray-700">
          If your listings, messages, or profile updates aren’t appearing:
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Log out and log back in.</li>
          <li>Ensure you’re using the same email across devices.</li>
          <li>Refresh the page after making changes.</li>
          <li>Clear cache if old data keeps appearing.</li>
        </ul>
      </section>

      {/* Error Messages */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Common Error Messages</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>“Something went wrong”:</strong>  
            Temporary issue — refresh the page.
          </li>
          <li>
            <strong>“Unable to upload file”:</strong>  
            Try a smaller file or different format.
          </li>
          <li>
            <strong>“Access restricted”:</strong>  
            You may need verification or profile completion.
          </li>
          <li>
            <strong>“Session expired”:</strong>  
            Log in again to continue.
          </li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our technical support team can assist with device issues, browser problems, upload failures, or account syncing.
        </p>

        <a
          href="/seller/support/contact"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Contact Support
        </a>
      </section>

      <a
        href="/seller/support"
        className="block text-center mt-10 px-5 py-3 bg-gray-100 border rounded-xl"
      >
        Back to Seller Support Center
      </a>
    </main>
  );
}
