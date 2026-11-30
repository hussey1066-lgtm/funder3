import { describe, expect, it } from "vitest";
import { validateEntities } from "@/lib/validation/validateEntities";

describe("Entity Validation", () => {
  it("passes valid directors", () => {
    const result = validateEntities(
      [
        {
          firstName: "John",
          lastName: "Smith",
          dob: "1980-01-01",
          email: "john@test.com",
          phone: "123456",
        },
      ],
      {
        entityName: "Director",
        requiredFields: [
          "firstName",
          "lastName",
          "dob",
          "email",
          "phone",
        ],
      }
    );

    expect(result).toBeNull();
  });

  it("fails missing surname", () => {
    const result = validateEntities(
      [
        {
          firstName: "John",
        },
      ],
      {
        entityName: "Director",
        requiredFields: [
          "firstName",
          "lastName",
        ],
      }
    );

    expect(result).not.toBeNull();
  });

  it("fails minimum count", () => {
    const result = validateEntities(
      [],
      {
        entityName: "Trustee",
        minCount: 1,
        requiredFields: [
          "firstName",
        ],
      }
    );

    expect(result).not.toBeNull();
  });

  it("fails maximum count", () => {
    const result = validateEntities(
      [
        { firstName: "A" },
        { firstName: "B" },
        { firstName: "C" },
      ],
      {
        entityName: "Trustee",
        maxCount: 2,
        requiredFields: [
          "firstName",
        ],
      }
    );

    expect(result).not.toBeNull();
  });
});
