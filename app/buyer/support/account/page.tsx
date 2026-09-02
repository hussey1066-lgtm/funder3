


export default function BuyerSupportAccountHelp() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-16">
      <section>
        <h1 className="text-4xl font-bold">Account & Profile Help</h1>
        <p className="text-gray-600 text-lg mt-2">
          Learn how to manage your buyer account, update your profile, and resolve login issues.
        </p>
      </section>

      {/* Creating an Account */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Creating a Buyer Account</h2>

        <p className="text-gray-700">
          Creating an account allows you to save listings, message sellers, and receive personalized recommendations.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Click <strong>Sign Up</strong> on the homepage.</li>
          <li>Enter your name, email, and password.</li>
          <li>Verify your email to activate your account.</li>
        </ul>
      </section>

      {/* Updating Profile */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Updating Your Profile</h2>

        <p className="text-gray-700">
          Your buyer profile determines the listings and opportunities recommended to you.
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Go to <strong>Buyer Dashboard → Profile</strong>.</li>
          <li>Edit your acquisition preferences, budget, sectors, and experience.</li>
          <li>Update your contact details anytime.</li>
        </ul>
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
          <li>Your profile is only visible to sellers you contact.</li>
          <li>You can enable privacy mode from the Settings page.</li>
          <li>Two-factor authentication (2FA) is available for added security.</li>
        </ul>
      </section>

      {/* Contact Support */}
      <section className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>

        <p className="text-gray-700">
          Our support team can assist with account recovery, profile issues, or login problems.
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
