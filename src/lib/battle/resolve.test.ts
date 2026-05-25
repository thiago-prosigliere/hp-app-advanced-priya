import { Character } from "@lib/constants/characters";
import { resolveBattle } from "./resolve";

const makeCharacter = (overrides: Partial<Character> = {}): Character => ({
  id: "test",
  ...overrides,
});

describe("resolveBattle", () => {
  it("returns the character with higher total as winner", () => {
    const strong = makeCharacter({
      id: "strong",
      wizard: true,
      house: "Gryffindor",
      patronus: "stag",
      wand: { wood: "holly", core: "phoenix feather", length: 11 },
      hogwartsStaff: true,
      alive: true,
      species: "human",
    });
    const weak = makeCharacter({ id: "weak" });

    const result = resolveBattle(strong, weak);
    expect(result.winner).toBe("left");
    expect(result.leftTotal).toBeGreaterThan(result.rightTotal);
    expect(result.decidingStat).toBeNull();
  });

  it("returns draw when both characters are identical", () => {
    const harry = makeCharacter({
      wizard: true,
      house: "Gryffindor",
      alive: true,
      species: "human",
    });
    const clone = makeCharacter({
      wizard: true,
      house: "Gryffindor",
      alive: true,
      species: "human",
    });

    const result = resolveBattle(harry, clone);
    expect(result.winner).toBe("draw");
    expect(result.decidingStat).toBeNull();
    expect(result.leftTotal).toBe(result.rightTotal);
  });
});
