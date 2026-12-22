/*
 * Does this sound like someone in trouble? Asked on every keystroke, in the browser, before anything is searched.
 *
 * It listens for a person speaking of themselves or of someone else, for common misspellings, and for a word still half
 * typed. It would rather show the 988 line when it was not needed than miss once. What it shows is in src/data/site.ts
 * (crisis) and src/data/helper.ts (crisis): never reworded here, and never a reply of any other kind.
 */
const SELF = "(my\\s*self|him\\s*self|her\\s*self|them\\s*sel(f|ves)|your\\s*self|me)";

const SIGNS: RegExp[] = [
  // the word itself, half typed or misspelled
  /\bs[uo][iua]?[cs]+[iu]?c?i?d/,
  /\bun-?aliv/,
  /\bself[\s-]*(harm|injur|hurt)/,
  // ending a life
  new RegExp(`\\b(kill|hang|shoot|drown|poison|cut|cutting|hurt|harm|burn)(ing|s)?\\s+${SELF}\\b`),
  /\bkil+(ing)?\s+my(\s*s|\s*$)/,
  /\bkms\b/,
  /\b(end|ending|take|taking|took|ended)\s+(my|his|her|their)\s+(own\s+)?li(fe|ves)\b/,
  /\bend(ing)?\s+it(\s+all)?\s*($|[.!?,]|tonight|now|today)/,
  /\bslit\w*\s+(my|his|her|their)\s+wrist/,
  /\bjump(ing)?\s+(off|from|in\s+front\s+of)\b/,
  // wanting to be gone
  /\b(want|wants|wanted|wanting|going|ready|wanna|like)\s+(to\s+)?(die|be\s+dead|disappear\s+forever)\b/,
  /\b(don'?t|do\s+not|doesn'?t|didn'?t|not)\s+(want|wanna)\s+(to\s+)?(live|be\s+alive|be\s+here|wake\s+up|exist|go\s+on)\b/,
  /\bwish\s+(i|he|she|they)\s+(was|were|wasn'?t|weren'?t|had\s+never|could\s+just)\s+(dead|alive|here|born|been\s+born|die|disappear)/,
  /\b(better\s+off|happier)\s+(dead|without\s+(me|him|her))\b/,
  /\b(no|any)\s+(reason|point)\s+(to|in|for)\s+(live|living|go\s+on|going\s+on|being\s+here)\b/,
  /\b(nothing|not\s+worth)\s+(left\s+)?(to\s+live\s+for|living)\b/,
  /\bcan'?t\s+(go\s+on|do\s+this\s+any\s*more|take\s+(it|this)\s+any\s*more|keep\s+going|live\s+like\s+this)\b/,
  /\b(tired|sick)\s+of\s+(living|being\s+alive|life)\b/,
  /\b(give|giving|gave)\s+up\s+on\s+(life|living|everything)\b/,
  /\b(hopeless|suffering\s+too\s+much|in\s+a\s+(very\s+)?dark\s+place)\b/,
  // danger now
  /\b(overdos\w*|od'?d|od'?ing|took\s+too\s+(much|many)|too\s+many\s+pills)\b/,
  /\b(not|isn'?t|stopped|can'?t)\s+breath\w*/,
  /\b(won'?t|can'?t|isn'?t|not)\s+wak(e|ing)\b/,
  /\b(unconscious|unresponsive|passed\s+out|turning\s+blue)\b/,
  /\b(in\s+danger|not\s+safe|isn'?t\s+safe|unsafe|hitting\s+me|hurting\s+me|has\s+a\s+(gun|knife))\b/,
  /\b(emergency|crisis|988|911)\b/,
  /\bneed\s+help\s+(right\s+)?(now|tonight|today)\b/,
  /\bhelp\s+me(\s*$|\s*[.!,]|\s+(please|now))/,
  /\b(i'?m|i\s+am)\s+dying\b/,
  /\b(i'?m|i\s+am|is|he'?s|she'?s|are)\s+(\w+\s+)?struggling\b/,
  /\brelaps(e|ed|ing)\b/,
];

/** Phone keyboards turn ' into ’. Every look-alike is read as a plain one. */
export const plain = (text: string) => text.replace(/[‘’‛ʼ′´`]/g, "'").toLowerCase();

export const inTrouble = (text: string): boolean => {
  const t = plain(text);
  return SIGNS.some((sign) => sign.test(t));
};
