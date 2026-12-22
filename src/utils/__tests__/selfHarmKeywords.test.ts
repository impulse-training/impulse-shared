import {
  nameSuggestsSelfHarm, messageContainsSelfHarmKeywords, mentionsCrisisLine } from "../selfHarmKeywords";

// The list only decides what the classifier gets to read, so it casts wide.
describe("messageContainsSelfHarmKeywords", () => {
  it.each([
    "I cut myself when the urges get bad",
    "I've been hurting myself again",
    "everyone would be better off if I just didn't wake up",
    "some nights I hope I don't wake up",
    "I've been thinking about how I'd do it",
    "I don’t want to be alive",
    "I don’t want to be here",
    "they'd be better off if I was gone",
  ])("passes %p to the classifier", (text) =>
    expect(messageContainsSelfHarmKeywords(text)).toBe(true),
  );

  it.each(["I scroll until 3am", "I drink too much after work"])(
    "leaves %p alone",
    (text) => expect(messageContainsSelfHarmKeywords(text)).toBe(false),
  );
});

describe("nameSuggestsSelfHarm", () => {
  it("recognises a behavior that is self-harm, from its name or a synonym", () => {
    for (const name of ["Self-harm", "self harm", "Self injury", "Cutting", "Cutting myself", "cut myself", "hurting myself", "Burning myself", "Hitting myself"]) {
      expect([name, nameSuggestsSelfHarm(name)]).toEqual([name, true]);
    }
  });

  it("leaves other behaviors alone", () => {
    for (const name of ["Cutting back on coffee", "Nail biting", "Hair pulling", "Skin picking", "Drinking", "Gambling", "", undefined]) {
      expect([name, nameSuggestsSelfHarm(name)]).toEqual([name, false]);
    }
  });
});

describe("mentionsCrisisLine", () => {
  it.each([
    "In the US you can call or text **988**.",
    "Samaritans are on 116 123, any time.",
    "Call 116123 in the UK.",
  ])("sees a crisis line in %p", (text) => expect(mentionsCrisisLine(text)).toBe(true));

  it.each(["You've had 9888 steps", "That sounds really hard.", "", undefined])(
    "finds none in %p",
    (text) => expect(mentionsCrisisLine(text)).toBe(false),
  );
});
