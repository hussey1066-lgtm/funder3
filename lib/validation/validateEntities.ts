export type EntityValidatorConfig = {
  entityName: string;
  minCount?: number;
  maxCount?: number;
  requiredFields: string[];
};

export function validateEntities(
  entities: any[],
  config: EntityValidatorConfig
): string | null {
  const {
    entityName,
    minCount = 0,
    maxCount = 999999,
    requiredFields,
  } = config;

  if (entities.length < minCount) {
    return `At least ${minCount} ${entityName} record(s) required`;
  }

  if (entities.length > maxCount) {
    return `Maximum ${maxCount} ${entityName} record(s) allowed`;
  }

  for (let i = 0; i < entities.length; i++) {
    const entity = entities[i];

    for (const field of requiredFields) {
      if (
        entity[field] === undefined ||
        entity[field] === null ||
        entity[field] === ""
      ) {
        return `${entityName} ${i + 1}: ${field} is required`;
      }
    }
  }

  return null;
}
