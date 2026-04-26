import { describe, expect, it } from "vitest";
import { groupAnagrams } from "../src/anagramas.js";

function normalize(groups: string[][]): string[][] {
  return groups
    .map((g) => [...g].sort())
    .sort((a, b) => a.join(",").localeCompare(b.join(",")));
}

describe("groupAnagrams", () => {
  it("agrupa palabras que son anagramas", () => {
    const input = ["eat", "tea", "tan", "ate", "nat", "bat"];

    const result = groupAnagrams(input);

    expect(normalize(result)).toEqual(
      normalize([
        ["eat", "tea", "ate"],
        ["tan", "nat"],
        ["bat"]
      ])
    );
  });

  it("A. retorna arreglo vacío si el input está vacío", () => {
    expect(groupAnagrams([])).toEqual([]);
  });

  it("B. agrupa correctamente cuando hay un solo valor", () => {
    expect(groupAnagrams(["solo"])).toEqual([["solo"]]);
  });

  it("C. si no hay anagramas, cada palabra queda en su propio grupo", () => {
    const input = ["uno", "dos", "tres", "cuatro", "cinco", "seis", "siete"];
    const result = groupAnagrams(input);

    expect(normalize(result)).toEqual(normalize(input.map((w) => [w])));
  });
});

