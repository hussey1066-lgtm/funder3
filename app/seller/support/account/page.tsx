


export default function SellerSupportAccountHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Account & Profile Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Learn how to manage your seller account, update your business profile, and resolve login issues.
        </p>
      </section>

      {/* Creating a Seller Account */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Creating a Seller Account</h2>

        <p className="text-gray-700">
          A seller account allows you to publish listings, respond to buyers, and manage documents.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Click <strong>Sign Up</strong> on the homepage.</li>
          <li>Select <strong>Seller Account</strong>.</li>
          <li>Enter your name, email, and password.</li>
          <li>Verify your email to activate your account.</li>
        </ul>
      </section>

      {/* Business Profile Setup */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Setting Up Your Business Profile</h2>

        <p className="text-gray-700">
          Your business profile helps buyers understand who they’re dealing with.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Go to <strong>Seller Dashboard → Profile</strong>.</li>
          <li>Add your business name and description.</li>
          <li>Upload a logo or business image.</li>
          <li>Provide contact details and business location.</li>
        </ul>
      </section>

      {/* Verification */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Seller Verification</h2>

        <p className="text-gray-700">
          Verification increases trust and improves buyer engagement. Some listings may require verification before publishing.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Identity verification</li>
          <li>Business ownership verification</li>
          <li>Document authenticity checks</li>
        </ul>

        <p className="text-gray-700">
          Verified sellers receive higher visibility and faster buyer responses.
        </p>
      </section>

      {/* Login Issues */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Login Issues</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>Forgot your password?</strong>  
            Click <strong>Reset Password</strong> on the login page.
          </li>
          <li>
            <strong>Not receiving verification emails?</strong>  
            Check your spam folder or whitelist our domain.
          </li>
          <li>
            <strong>Account locked?</strong>  
            Too many failed attempts — wait 10 minutes or contact support.
          </li>
          <li>
            <strong>Changed your email?</strong>  
            Update it from your profile settings.
          </li>
        </ul>
      </section>

      {/* Privacy & Security */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Privacy & Security</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Your business profile is visible to buyers viewing your listings.</li>
          <li>You can enable privacy mode from the Settings page.</li>
          <li>Two-factor authentication (2FA) is available for added security.</li>
        </ul>
      </section>

      {/* Troubleshooting */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Troubleshooting Account Issues</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            <strong>Profile not updating:</strong>  
            Refresh the page or log out and back in.
          </li>
          <li>
            <strong>Business details incorrect:</strong>  
            Edit them from Seller Dashboard → Profile.
          </li>
          <li>
            <strong>Can’t publish listings:</strong>  
            Ensure your profile and verification are complete.
          </li>
          <li>
            <strong>Missing notifications:</strong>  
            Check your email settings and spam folder.
          </li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our support team can assist with account recovery, profile issues, or verification problems.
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
