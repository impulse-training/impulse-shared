import { behaviorConsequenceSchema, personSchema } from "../lifeMemory";

const now = new Date();
describe("life memory", () => {
  it("keeps a person in the user's terms", () => {
    expect(personSchema.parse({ userId: "u", name: "Fernanda", relation: "wife", said: "my wife Fernanda", saidOn: "2026-12-13", lastMentionedOn: "2026-12-13", sourceSessionId: "s", createdAt: now, updatedAt: now }).relation).toBe("wife");
  });
  it("dates a consequence against a behavior", () => {
    expect(() => behaviorConsequenceSchema.parse({ userId: "u", behaviorId: "b", what: "uncoordinated", said: "dropped a spoon", occurredOn: "13 Dec", saidOn: "2026-12-13", sourceSessionId: "s", createdAt: now, updatedAt: now })).toThrow();
  });
});
