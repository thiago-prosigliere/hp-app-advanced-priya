import { Character } from "@lib/constants/characters";
import {
  calcMagicalPower,
  calcCourage,
  calcWisdom,
  calcCunning,
  calcLoyalty,
  calculateStats,
  totalPower,
} from "./stats";

const makeCharacter = (overrides: Partial<Character> = {}): Character => ({
  id: "test",
  ...overrides,
});

describe("calcMagicalPower", () => {
  it("gives wizard +30 more than non-wizard", () => {
    const wizard = calcMagicalPower(makeCharacter({ wizard: true }));
    const muggle = calcMagicalPower(makeCharacter({ wizard: false }));
    expect(wizard - muggle).toBe(30);
  });

  it("adds +15 for having a patronus", () => {
    const base = calcMagicalPower(makeCharacter({ wizard: true }));
    const withPatronus = calcMagicalPower(
      makeCharacter({ wizard: true, patronus: "stag" })
    );
    expect(withPatronus - base).toBe(15);
  });

  it("clamps at 100 for a fully maxed-out character", () => {
    const maxCharacter = makeCharacter({
      wizard: true,
      ancestry: "pure-blood",
      patronus: "stag",
      wand: { wood: "elder", core: "phoenix", length: 15 },
    });
    expect(calcMagicalPower(maxCharacter)).toBeLessThanOrEqual(100);
  });
});

describe("calcCourage", () => {
  it("scores Gryffindor higher than Slytherin", () => {
    const gryffindor = calcCourage(makeCharacter({ house: "Gryffindor" }));
    const slytherin = calcCourage(makeCharacter({ house: "Slytherin" }));
    expect(gryffindor).toBeGreaterThan(slytherin);
  });
});

describe("calcWisdom", () => {
  it("adds +10 for phoenix wand core", () => {
    const base = calcWisdom(makeCharacter());
    const phoenix = calcWisdom(
      makeCharacter({ wand: { core: "phoenix feather" } })
    );
    expect(phoenix - base).toBe(10);
  });
});

describe("calcCunning", () => {
  it("adds +5 per alias", () => {
    const noAliases = calcCunning(makeCharacter());
    const twoAliases = calcCunning(
      makeCharacter({ alternate_names: ["A", "B"] })
    );
    expect(twoAliases - noAliases).toBe(10);
  });
});

describe("calcLoyalty", () => {
  it("scores half-giant higher than human", () => {
    const human = calcLoyalty(makeCharacter({ species: "human" }));
    const halfGiant = calcLoyalty(makeCharacter({ species: "half-giant" }));
    expect(halfGiant).toBeGreaterThan(human);
  });
});

describe("calculateStats", () => {
  it("returns all five stats", () => {
    const stats = calculateStats(makeCharacter());
    expect(stats).toHaveProperty("magicalPower");
    expect(stats).toHaveProperty("courage");
    expect(stats).toHaveProperty("wisdom");
    expect(stats).toHaveProperty("cunning");
    expect(stats).toHaveProperty("loyalty");
  });

  it("handles a character with no data without crashing", () => {
    const stats = calculateStats({ id: "empty" });
    for (const value of Object.values(stats)) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(100);
    }
  });
});

describe("totalPower", () => {
  it("sums all five stats", () => {
    const stats = {
      magicalPower: 10,
      courage: 20,
      wisdom: 30,
      cunning: 40,
      loyalty: 50,
    };
    expect(totalPower(stats)).toBe(150);
  });
});
