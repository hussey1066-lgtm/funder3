import buyerTemplates from "@/app/data/andy/buyerTemplates.json";
import sellerTemplates from "@/app/data/andy/sellerTemplates.json";
import offerTemplates from "@/app/data/andy/offerTemplates.json";
import progressionTemplates from "@/app/data/andy/progressionTemplates.json";
import marketingEngine from "@/app/data/andy/marketingEngine.json";
import journeyEngine from "@/app/data/andy/journeyEngine.json";

class AndyEngine {
  constructor() {
    this.templates = {
      buyerTemplates,
      sellerTemplates,
      offerTemplates,
      progressionTemplates
    };

    this.marketing = marketingEngine;
    this.journeys = journeyEngine;
  }

  getJourney(journeyName) {
    return this.journeys.journeys[journeyName] || null;
  }

  getJourneySteps(journeyName) {
    const journey = this.getJourney(journeyName);

    if (!journey) {
      return [];
    }

    return journey.steps || [];
  }

  getStep(journeyName, stepId) {
    const journey = this.getJourney(journeyName);

    if (!journey) {
      return null;
    }

    return (
      journey.steps.find(
        (step) => step.id === stepId
      ) || null
    );
  }

  getNextStep(journeyName, currentStepId) {
    const step = this.getStep(
      journeyName,
      currentStepId
    );

    if (!step) {
      return null;
    }

    return step.next;
  }

  getMarketingOutputs() {
    return this.marketing.marketingOutputs ||
      this.journeys.marketingOutputs ||
      [];
  }

  getTemplate(path) {
    const parts = path.split(".");

    let current = this.templates[parts[0]];

    if (!current) {
      return null;
    }

    for (let i = 1; i < parts.length; i++) {
      current = current?.[parts[i]];

      if (!current) {
        return null;
      }
    }

    return current;
  }

  getMessage(path) {
    const template = this.getTemplate(path);

    if (!template) {
      return null;
    }

    return template.message || template;
  }

  getBuyerMessage(section, key) {
    return (
      buyerTemplates?.stages?.[section]?.[key] ||
      null
    );
  }

  getSellerMessage(section, key) {
    return (
      sellerTemplates?.stages?.[section]?.[key] ||
      null
    );
  }

  getOfferMessage(section, key) {
    return (
      offerTemplates?.[section]?.[key] ||
      null
    );
  }

  getProgressionMessage(section, key) {
    return (
      progressionTemplates?.stages?.[section]?.[
        key
      ] || null
    );
  }

  generateListingHeadline(data) {
    const template =
      this.marketing.listingTemplates.headline;

    return template
      .replace(
        "{bedrooms}",
        data.bedrooms || ""
      )
      .replace(
        "{propertyType}",
        data.propertyType || ""
      )
      .replace(
        "{location}",
        data.location || ""
      );
  }

  generateSeoTitle(data) {
    const template =
      this.marketing.seo.title;

    return template
      .replace(
        "{bedrooms}",
        data.bedrooms || ""
      )
      .replace(
        "{propertyType}",
        data.propertyType || ""
      )
      .replace(
        "{location}",
        data.location || ""
      );
  }

  getImagePrompt(type) {
    return (
      this.marketing.imagePrompts[type] ||
      null
    );
  }
}

const andy = new AndyEngine();

export default andy;
