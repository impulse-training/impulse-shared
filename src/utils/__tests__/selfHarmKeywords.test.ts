import { messageContainsSelfHarmKeywords } from "../selfHarmKeywords";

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
