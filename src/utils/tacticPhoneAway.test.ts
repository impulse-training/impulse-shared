import type { Tactic } from "../schemas";
import { planEndsPhoneAway, tacticPutsPhoneAway } from "./tacticPhoneAway";

const tactic = (title: string, text = title, step: object = {}) =>
  ({ title, steps: [{ text, mode: "default", ...step }] }) as unknown as Tactic;

describe("tacticPutsPhoneAway", () => {
  it.each([
    "Phone across the room",
    "Dock the phone across the room",
    "Put phone outside room",
    "Put your phone on the charger across the room and walk away.",
    "Put the phone in the hallway and come back",
    "Put your phone in the kitchen drawer",
    "Leave your phone in another room",
    "Leave your phone and go outside",
    "Put your phone down and look out of the window",
    "Put away your phone",
    "Step away from your phone",
    "Go for a walk without your phone",
  ])("%s", (text) => {
    expect(tacticPutsPhoneAway(tactic(text))).toBe(true);
  });

  it.each([
    "Box Breathing",
    "Leave the Room",
    "Put the Vape in the Basement",
    "Put your phone on silent, then walk away",
    "Set your phone to grayscale",
    "Leave your phone on silent",
    "Set a timer on your phone and walk outside",
    "Call a friend on your phone",
    "Pick up your phone and text Sam",
    "Don't leave your phone in the other room",
  ])("not: %s", (text) => {
    expect(tacticPutsPhoneAway(tactic(text))).toBe(false);
  });

  it("reads the step when the title does not say it", () => {
    expect(
      tacticPutsPhoneAway(tactic("Clear the room", "Leave your phone in the hall.")),
    ).toBe(true);
  });

  it("is not one when a step needs the phone", () => {
    const text = "Put your phone across the room";
    expect(tacticPutsPhoneAway(tactic(text, text, { durationSeconds: 60 }))).toBe(false);
    expect(tacticPutsPhoneAway(tactic(text, text, { requiresPhotoVerification: true }))).toBe(false);
    expect(tacticPutsPhoneAway(tactic(text, text, { mode: "audio" }))).toBe(false);
  });

  it("leaves a device-restart tactic to its own completion", () => {
    expect(
      tacticPutsPhoneAway({
        ...tactic("Put your phone away"),
        completionTrigger: "device-restart",
      }),
    ).toBe(false);
  });
});

describe("planEndsPhoneAway", () => {
  const tacticsByPath = {
    "tactics/a": tactic("Box Breathing"),
    "tactics/b": tactic("Phone across the room"),
  };
  it("goes by the plan's last tactic", () => {
    const plan = (...paths: string[]) => ({
      tactics: paths.map((path) => ({ path })),
      tacticsByPath,
    });
    expect(planEndsPhoneAway(plan("tactics/a", "tactics/b"))).toBe(true);
    expect(planEndsPhoneAway(plan("tactics/b", "tactics/a"))).toBe(false);
    expect(planEndsPhoneAway(undefined)).toBe(false);
  });
});
