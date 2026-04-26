export function groupAnagrams(words: string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const word of words) {
    const key = word.split("").sort().join("");
    const current = groups.get(key);
    if (current) current.push(word);
    else groups.set(key, [word]);
  }

  return [...groups.values()];
}

