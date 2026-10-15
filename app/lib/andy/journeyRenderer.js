export function getStage(journey, stageId) {
  if (!journey?.stages) {
    return null;
  }

  return journey.stages[stageId] || null;
}

export function getNextStage(journey, stageId) {
  const stage = getStage(journey, stageId);

  if (!stage) {
    return null;
  }

  return stage.next || null;
}

export function getProgress(journey, currentStageId) {
  const stages = Object.keys(journey.stages);

  const currentIndex = stages.indexOf(currentStageId);

  if (currentIndex === -1) {
    return 0;
  }

  return Math.round(
    ((currentIndex + 1) / stages.length) * 100
  );
}

export function getInputs(journey, stageId) {
  const stage = getStage(journey, stageId);

  return stage?.inputs || [];
}

export function getUI(journey, stageId) {
  const stage = getStage(journey, stageId);

  return stage?.ui || {};
}

export function getLayout(journey, stageId) {
  const ui = getUI(journey, stageId);

  return ui.layout || "questionnaire";
}

export function getPresentation(journey, stageId) {
  const ui = getUI(journey, stageId);

  return ui.presentation || {};
}

export function getResponsiveConfig(
  journey,
  stageId,
  viewport = "desktop"
) {
  const ui = getUI(journey, stageId);

  if (!ui?.responsive) {
    return {};
  }

  return ui.responsive[viewport] || {};
}

export function isComplete(
  journey,
  stageId,
  data = {}
) {
  const stage = getStage(journey, stageId);

  if (!stage) {
    return false;
  }

  const criteria =
    stage.completionCriteria || [];

  if (!criteria.length) {
    return true;
  }

  return criteria.every(
    (field) =>
      data[field] !== undefined &&
      data[field] !== null &&
      data[field] !== ""
  );
}

export function validateStage(
  journey,
  stageId,
  data = {}
) {
  const stage = getStage(journey, stageId);

  if (!stage) {
    return {
      valid: false,
      errors: ["Stage not found"]
    };
  }

  const errors = [];

  (stage.inputs || []).forEach(
    (input) => {
      if (
        input.required &&
        (
          data[input.field] === undefined ||
          data[input.field] === null ||
          data[input.field] === ""
        )
      ) {
        errors.push(
          `${input.label || input.field} is required`
        );
      }
    }
  );

  return {
    valid: errors.length === 0,
    errors
  };
}

export function buildStageViewModel(
  journey,
  stageId,
  data = {}
) {
  const stage = getStage(
    journey,
    stageId
  );

  if (!stage) {
    return null;
  }

  return {
    id: stage.id,
    title: stage.title,
    description: stage.description,
    message: stage.message,
    tone: stage.tone,

    progress: getProgress(
      journey,
      stageId
    ),

    ui: getUI(
      journey,
      stageId
    ),

    inputs: getInputs(
      journey,
      stageId
    ),

    presentation:
      getPresentation(
        journey,
        stageId
      ),

    nextStage:
      getNextStage(
        journey,
        stageId
      ),

    complete:
      isComplete(
        journey,
        stageId,
        data
      )
  };
}
