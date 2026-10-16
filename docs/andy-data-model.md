# Andy Data Model

Version: 1.0

Checkpoint:

- Branch: andy-foundation
- Tag: andy-foundation-v1
- Commit: df21ade

---

## Purpose

Andy is not a chatbot.

Andy is a Journey Engine.

Andy guides users from their current situation to their desired outcome.

Every journey must answer:

1. Where am I?
2. What just happened?
3. What happens next?

---

## Andy Architecture

Andy Brain
│
├── Common Templates
│
├── Journey Templates
│
├── Marketing Engine
│
├── Message Router
│
├── Journey Engine
│
└── Runtime Engine

---

## Core Components

## Common Templates

Reusable messages shared by every journey.

Examples:

- Welcome
- Progress
- Updates
- Delays
- Risks
- Success
- Completion
- Aftercare

File:

app/data/andy/commonTemplates.json

---

## Journey Templates

Journey-specific content.

Andy should think in journeys first.

Not buyers.

Not sellers.

Not templates.

Journeys.

---

## Property Seller Journey

Stages:

1. Welcome
2. About Seller
3. Property Intent
4. Property Type
5. Location
6. Property Details
7. Features
8. Location Benefits
9. Marketing Profile
10. Pricing
11. Viewing Responsibility
12. Publish
13. Buyer Match
14. Offer
15. Negotiation
16. Sale Agreed
17. Progression
18. Exchange
19. Completion
20. Aftercare

Proposed File:

app/data/andy/propertySellerJourney.json

---

## Property Buyer Journey

Stages:

1. Welcome
2. Buyer Intent
3. Lifestyle Discovery
4. Location
5. Property Requirements
6. Features
7. Budget
8. Finance
9. Matching
10. Viewings
11. Offer
12. Negotiation
13. Sale Agreed
14. Progression
15. Exchange
16. Completion
17. Aftercare

Proposed File:

app/data/andy/propertyBuyerJourney.json

---

## Business Seller Journey

Stages:

1. Welcome
2. Business Overview
3. Industry
4. Financials
5. Growth Potential
6. Valuation
7. Marketing
8. Buyer Matching
9. Negotiation
10. Completion

Proposed File:

app/data/andy/businessSellerJourney.json

---

## Business Buyer Journey

Stages:

1. Welcome
2. Acquisition Goals
3. Industry Preference
4. Budget
5. Matching
6. Due Diligence
7. Negotiation
8. Completion

Proposed File:

app/data/andy/businessBuyerJourney.json

---

## Funding Journey

Stages:

1. Welcome
2. Funding Requirement
3. Purpose
4. Eligibility
5. Product Matching
6. Application
7. Review
8. Offer
9. Completion

Proposed File:

app/data/andy/fundingJourney.json

---

## Investor Journey

Stages:

1. Welcome
2. Investment Goals
3. Risk Profile
4. Opportunity Matching
5. Review
6. Investment Decision
7. Portfolio Management

Proposed File:

app/data/andy/investorJourney.json

---

## Aftercare Journey

Stages:

1. Welcome
2. Utilities
3. Insurance
4. Maintenance
5. Professional Services
6. Ongoing Support

Proposed File:

app/data/andy/aftercareJourney.json

---

## Marketing Engine

Responsibilities:

- Listing Descriptions
- SEO Titles
- Meta Descriptions
- Keywords
- Social Media
- Brochures
- Buyer Personas
- Image Prompts

File:

app/data/andy/marketingEngine.json

Status:
Implemented

---

## Journey Engine

Responsibilities:

- Define Journeys
- Define Steps
- Define Progression
- Define Navigation

File:

app/data/andy/journeyEngine.json

Status:
Implemented

---

## Message Router

Responsibilities:

- Event → Message Mapping

Examples:

buyerMatchFound
offerReceived
offerAccepted
contractsExchanged
completion

Proposed File:

app/data/andy/messageRouter.json

Status:
Not Built

---

## Runtime Engine

Responsibilities:

- Load Templates
- Load Journeys
- Resolve Messages
- Resolve Navigation
- Generate Outputs

File:

app/lib/andy/andyEngine.js

Status:
Implemented (Foundation)

---

## Current State

Implemented:

✅ marketingEngine.json
✅ journeyEngine.json
✅ andyEngine.js

Needs Rebuild:

❌ buyerTemplates.json
❌ sellerTemplates.json
❌ offerTemplates.json
❌ progressionTemplates.json

---

## Architectural Decision

Current Model:

buyerTemplates.json
sellerTemplates.json
offerTemplates.json
progressionTemplates.json

Possible Future Model:

propertySellerJourney.json
propertyBuyerJourney.json
businessSellerJourney.json
businessBuyerJourney.json
fundingJourney.json
investorJourney.json
aftercareJourney.json

Reason:

Users experience journeys, not template categories.

This remains the preferred long-term direction.
