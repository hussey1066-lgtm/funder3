# Andy UI Schema

Version: 1.0

---

## Purpose

Andy Journeys must drive the user interface.

React should render the journey.

React should not contain journey logic.

The journey files become the source of truth.

---

## Stage Schema

Every stage must follow:

```json
{
  "id": "",
  "title": "",
  "description": "",

  "category": "",

  "tone": "",

  "required": true,

  "progressWeight": 0,

  "estimatedMinutes": 0,

  "message": "",

  "ui": {},

  "inputs": [],

  "validations": [],

  "outputs": [],

  "dependencies": [],

  "completionCriteria": [],

  "next": null
}
```

---

## UI Schema

```json
{
  "ui": {
    "layout": "",

    "icon": "",

    "theme": "",

    "showProgress": true,

    "showSidebar": false,

    "showSummary": false,

    "showAndyAvatar": true,

    "showWatch": true,

    "allowSave": true,

    "allowSkip": false,

    "animation": "",

    "primaryActionLabel": "",

    "secondaryActionLabel": "",

    "cardStyle": "",

    "responsive": {},

    "presentation": {}
  }
}
```

---

## Layout Types

```json
[
  "singleColumn",
  "twoColumn",
  "wizard",
  "questionnaire",
  "summary",
  "review",
  "completion"
]
```

---

## Theme Types

```json
[
  "neutral",
  "seller",
  "buyer",
  "marketing",
  "transaction",
  "completion"
]
```

---

## Animation Types

```json
[
  "fade",
  "slide",
  "scale",
  "none"
]
```

---

## Card Styles

```json
[
  "standard",
  "highlight",
  "premium",
  "success"
]
```

---

## Responsive Schema

```json
{
  "responsive": {
    "mobile": {
      "columns": 1,
      "sidebar": false,
      "summary": false,
      "cardWidth": "full",
      "inputSize": "large",
      "buttonLayout": "stack"
    },

    "tablet": {
      "columns": 2,
      "sidebar": false,
      "summary": true,
      "cardWidth": "medium",
      "inputSize": "medium",
      "buttonLayout": "inline"
    },

    "desktop": {
      "columns": 2,
      "sidebar": true,
      "summary": true,
      "cardWidth": "wide",
      "inputSize": "medium",
      "buttonLayout": "inline"
    }
  }
}
```

---

## Card Width Types

```json
[
  "full",
  "medium",
  "wide"
]
```

---

## Input Size Types

```json
[
  "small",
  "medium",
  "large"
]
```

---

## Button Layout Types

```json
[
  "stack",
  "inline"
]
```

---

## Presentation Schema

```json
{
  "presentation": {
    "heroImage": true,

    "andyAvatar": true,

    "showWatch": true,

    "backgroundStyle": "gradient",

    "illustration": ""
  }
}
```

---

## Background Styles

```json
[
  "solid",
  "gradient",
  "glass",
  "image"
]
```

---

## Illustration Types

```json
[
  "seller",
  "buyer",
  "property",
  "location",
  "marketing",
  "offer",
  "negotiation",
  "completion",
  "aftercare"
]
```

---

## Example Stage

```json
{
  "id": "propertyDetails",

  "title": "Property Details",

  "description": "Core property information",

  "category": "property",

  "tone": "professional",

  "required": true,

  "progressWeight": 10,

  "estimatedMinutes": 4,

  "message": "Let's build an accurate profile of your property.",

  "ui": {
    "layout": "questionnaire",

    "icon": "home",

    "theme": "seller",

    "showProgress": true,

    "showSidebar": true,

    "showSummary": true,

    "showAndyAvatar": true,

    "showWatch": true,

    "allowSave": true,

    "allowSkip": false,

    "animation": "slide",

    "primaryActionLabel": "Continue",

    "secondaryActionLabel": "Save Draft",

    "cardStyle": "standard",

    "responsive": {
      "mobile": {
        "columns": 1,
        "sidebar": false,
        "summary": false,
        "cardWidth": "full",
        "inputSize": "large",
        "buttonLayout": "stack"
      },

      "tablet": {
        "columns": 2,
        "sidebar": false,
        "summary": true,
        "cardWidth": "medium",
        "inputSize": "medium",
        "buttonLayout": "inline"
      },

      "desktop": {
        "columns": 2,
        "sidebar": true,
        "summary": true,
        "cardWidth": "wide",
        "inputSize": "medium",
        "buttonLayout": "inline"
      }
    },

    "presentation": {
      "heroImage": true,
      "andyAvatar": true,
      "showWatch": true,
      "backgroundStyle": "gradient",
      "illustration": "property"
    }
  },

  "inputs": [],

  "validations": [],

  "outputs": [],

  "dependencies": [],

  "completionCriteria": [],

  "next": "features"
}
```

---

## Design Principle

The journey file controls:

- Flow
- Copy
- Inputs
- Validation
- Progress
- Outputs
- Navigation
- Responsive behaviour
- Visual presentation

React only renders what the journey describes.

Journey JSON becomes the source of truth.
