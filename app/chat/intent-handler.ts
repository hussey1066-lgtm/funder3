export function getIntent(intent: string) {
  switch (intent) {

    // NEW VISITOR ONBOARDING
    case "loan":
      return {
        mode: "new",
        message:
          "Great, let’s get started. Are you looking for a personal loan or a business loan?"
      };

    case "investor":
      return {
        mode: "new",
        message:
          "Thanks for choosing funder. What type of investment are you interested in — short‑term, long‑term, or high‑yield?"
      };

    case "business-investment":
      return {
        mode: "new",
        message:
          "Tell me about your business. What kind of investment are you seeking?"
      };

    case "business-market":
      return {
        mode: "new",
        message:
          "Are you looking to buy a business or sell one?"
      };

    case "property-market":
      return {
        mode: "new",
        message:
          "Are you buying or selling a property today?"
      };

    case "agent":
      return {
        mode: "new",
        message:
          "What type of agent do you need — broker, accountant, lawyer, or insurance specialist?"
      };

    case "aftercare":
      return {
        mode: "new",
        message:
          "What kind of aftercare support do you need — accounting, legal, insurance, compliance, or building services?"
      };

    // WHAT IS FUNDER
    case "about":
      return {
        mode: "about",
        message:
          "Funder connects loans, investments, business deals, property deals, agents, and aftercare — all through AI chat."
      };

    // RETURNING USERS
    case "login":
      return {
        mode: "login",
        message:
          "Please enter your email or phone number to continue."
      };

    case "progress":
      return {
        mode: "progress",
        message:
          "Welcome back. Here’s your progress summary."
      };

    case "seller":
      return {
        mode: "seller",
        message:
          "Here’s your seller account overview."
      };

    case "advertiser":
      return {
        mode: "advertiser",
        message:
          "Here’s your advert and account status."
      };

    case "questions":
      return {
        mode: "questions",
        message:
          "Here are the questions that need your attention."
      };

    // FALLBACK — ANYTHING ELSE
    default:
      return {
        mode: "default",
        message:
          "Sure, I can help with anything. If you need something else, we can set up a WhatsApp or Teams call, or you can message us on your preferred platform. Just give us your details and one of our team will help you.",
        showForm: true
      };
  }
}
