const INTENTS = require("./intentDictionary");

function normalize(msg) {
  return msg
    .toLowerCase()
    .replace(/\b(my|the|please|a|an)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const detectIntent = (msg) => {
  const input = normalize(msg);

  let bestIntent = "UNKNOWN";
  let bestScore = 0;

  for (const intent in INTENTS) {
    const keywords = INTENTS[intent];

    let score = 0;

    keywords.forEach(word => {
      const cleanWord = normalize(word);

      // Exact match boost
      if (input === cleanWord) {
        score += 100;
      }

      // Word match scoring
      const words = cleanWord.split(" ");
      words.forEach(w => {
        if (input.includes(w)) {
          score += 2;
        }
      });
    });

    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  return bestIntent;
};

module.exports = detectIntent;