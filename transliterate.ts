export function transliterate(input: string): string {
  const replacements: Array<[string, string]> = [
    ['karuNaakaralaa', 'කරුණාකරලා'],
    ['oyata', 'ඔයාට'],
    ['oyaa', 'ඔයා'],
    ['heta', 'හෙට'],
    ['gedhara', 'ගෙදර'],
    ['hari', 'හරි'],
    ['katharagama', 'කතරගම'],
    ['lamayi', 'ළමයි'],
    ['yamu', 'යමු'],
    ['mama', 'මම'],
    ['puluvandha', 'පුළුවන්ද']
  ];

  let out = input;
  // Replace longer keys first to avoid partial matches
  const keys = replacements.map(r => r[0]).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    const value = replacements.find(r => r[0] === key)![1];
    const re = new RegExp(key, 'gi');
    out = out.replace(re, value);
  }

  return out;
}

export default transliterate;
