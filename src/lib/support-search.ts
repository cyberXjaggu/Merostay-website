export interface SearchableFaq {
  id: string;
  topicId: string;
  topicTitle: string;
  question: string;
  keywords: readonly string[];
  bodyText: string;
}

export interface SearchMatch<T extends SearchableFaq = SearchableFaq> {
  item: T;
  score: number;
  matchedTerms: string[];
}

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "to",
  "of",
  "in",
  "on",
  "for",
  "with",
  "my",
  "me",
  "i",
  "it",
  "its",
  "do",
  "does",
  "did",
  "can",
  "could",
  "should",
  "would",
  "how",
  "what",
  "where",
  "when",
  "why",
  "if",
  "or",
  "and",
  "this",
  "that",
  "these",
  "those",
  "from",
  "at",
  "by",
  "as",
  "am",
  "your",
  "about",
  "look",
  "looks",
  "get",
  "got",
  "have",
  "has",
  "had",
  "there",
  "up",
  "out",
  "will",
  "not",
  "no",
  "very",
  "just",
  "please",
  "help",
  "need",
  "want",
  "trying",
  "try",
]);

const PROTECTED_TRAILING_S = new Set([
  "gps",
  "ios",
  "sms",
  "pass",
  "access",
  "address",
  "status",
  "details",
]);

const PHRASE_REPLACEMENTS: readonly [RegExp, string][] = [
  [/\bnot showing\b/g, "missing"],
  [/\bnot loading\b/g, "loading fail"],
  [/\bnot working\b/g, "fail"],
  [/\bcan\s*'\s*t\b|\bcant\b|\bcannot\b/g, "cannot fail"],
  [/\bwon\s*'\s*t\b|\bwont\b/g, "cannot fail"],
  [/\blog\s*in\b|\bsign\s*in\b/g, "login"],
  [/\bsign\s*up\b/g, "signup"],
  [/\bpass\s*word\b/g, "password"],
  [/\bforgot\s+password\b/g, "forgot password reset"],
  [/\bwi\s*fi\b/g, "wifi"],
];

const SYNONYM_GROUPS: readonly (readonly string[])[] = [
  ["amenity", "facility", "feature", "wifi", "parking", "water", "balcony", "kitchen", "electricity", "bathroom"],
  ["missing", "absent", "hidden", "omitted", "blank", "unavailable", "incomplete", "disappear", "invisible"],
  ["wrong", "incorrect", "inaccurate", "mistake", "mistaken", "false", "misplaced", "mismatched", "bad"],
  ["location", "pin", "map", "address", "area", "neighbourhood", "neighborhood", "spot", "coordinate", "gps", "marker", "place"],
  ["property", "listing", "room", "flat", "apartment", "hostel", "unit", "home", "house", "stay"],
  ["detail", "info", "information", "description", "rent", "price", "deposit", "cost"],
  ["upload", "submit", "publish", "post", "add", "create", "list"],
  ["photo", "image", "picture", "pic", "gallery", "cover", "camera", "media"],
  ["fail", "failed", "failing", "cannot", "unable", "stuck", "error", "broken", "problem", "issue", "trouble", "blocked", "crash", "slow", "bug", "glitch"],
  ["pending", "approval", "approve", "approved", "review", "reviewed", "waiting", "wait", "moderation", "draft", "status"],
  ["contact", "message", "msg", "chat", "call", "reach", "talk", "ask", "reply", "enquiry", "inquiry"],
  ["owner", "landlord", "host", "manager"],
  ["delete", "remove", "erase", "close", "deactivate", "permanent", "permanently", "wipe"],
  ["account", "profile", "user"],
  ["password", "passcode", "forgot", "forgotten", "reset", "recover", "recovery", "locked"],
  ["login", "signin", "signup", "auth", "authenticate", "access", "otp"],
  ["android", "phone", "device", "mobile", "install", "download", "play", "compatible", "compatibility", "ios", "iphone"],
];

const TOKEN_TO_CONCEPTS = new Map<string, string[]>();
SYNONYM_GROUPS.forEach((group, groupIndex) => {
  const conceptId = `concept_${groupIndex}`;
  for (const raw of group) {
    const stemmed = stemToken(raw);
    const existing = TOKEN_TO_CONCEPTS.get(stemmed) ?? [];
    if (!existing.includes(conceptId)) {
      existing.push(conceptId);
      TOKEN_TO_CONCEPTS.set(stemmed, existing);
    }
  }
});

export function normalizeQueryText(input: string): string {
  let cleaned = input
    .toLowerCase()
    .replace(/['’]/g, "'")
    .replace(/[^a-z0-9'\s-]+/g, " ")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  for (const [pattern, replacement] of PHRASE_REPLACEMENTS) {
    cleaned = cleaned.replace(pattern, replacement);
  }

  return cleaned.replace(/'/g, "").replace(/\s+/g, " ").trim();
}

export function stemToken(token: string): string {
  if (!token || token.length <= 3) return token;
  if (PROTECTED_TRAILING_S.has(token)) {
    return token === "details" ? "detail" : token;
  }
  if (token.endsWith("ies") && token.length > 4) {
    return `${token.slice(0, -3)}y`;
  }
  if (/(ches|shes|sses|xes|zes)$/.test(token) && token.length > 4) {
    return token.slice(0, -2);
  }
  if (token.endsWith("ing") && token.length > 5) {
    return token.slice(0, -3);
  }
  if (token.endsWith("ed") && token.length > 4 && !token.endsWith("eed")) {
    return token.slice(0, -2);
  }
  if (token.endsWith("s") && !token.endsWith("ss")) {
    return token.slice(0, -1);
  }
  return token;
}

export function tokenizeText(input: string): string[] {
  const normalized = normalizeQueryText(input);
  if (!normalized) return [];
  const rawTokens = normalized.split(" ").filter(Boolean);
  const meaningful: string[] = [];
  const seen = new Set<string>();

  for (const raw of rawTokens) {
    if (STOP_WORDS.has(raw)) continue;
    const stem = stemToken(raw);
    if (!stem || stem.length < 2 || STOP_WORDS.has(stem)) continue;
    if (!seen.has(stem)) {
      seen.add(stem);
      meaningful.push(stem);
    }
  }
  return meaningful;
}

function expandConcepts(tokens: string[]): Set<string> {
  const concepts = new Set<string>();
  for (const t of tokens) {
    const mapped = TOKEN_TO_CONCEPTS.get(t);
    if (mapped) {
      for (const c of mapped) concepts.add(c);
    }
  }
  return concepts;
}

export function searchSupportFaqs<T extends SearchableFaq>(
  items: readonly T[],
  rawQuery: string
): SearchMatch<T>[] {
  const normalizedQuery = normalizeQueryText(rawQuery);
  if (!normalizedQuery) return [];

  const queryTokens = tokenizeText(rawQuery);
  if (queryTokens.length === 0) return [];

  const results: SearchMatch<T>[] = [];

  for (const item of items) {
    const normQuestion = normalizeQueryText(item.question);
    const normKeywords = item.keywords.map((k) => normalizeQueryText(k));

    const questionTokens = new Set(tokenizeText(item.question));
    const keywordTokens = new Set(tokenizeText(item.keywords.join(" ")));
    const topicTokens = new Set(tokenizeText(item.topicTitle));
    const bodyTokens = new Set(tokenizeText(item.bodyText));

    const questionConcepts = expandConcepts([...questionTokens]);
    const keywordConcepts = expandConcepts([...keywordTokens]);
    const topicConcepts = expandConcepts([...topicTokens]);
    const bodyConcepts = expandConcepts([...bodyTokens]);

    let score = 0;
    const matchedTerms: string[] = [];
    let exactTokenHits = 0;
    let conceptHits = 0;

    // Exact phrase boosts
    const rawClean = rawQuery.toLowerCase().replace(/[^a-z0-9\s]+/g, " ").replace(/\s+/g, " ").trim();
    if (rawClean.length >= 3 && normQuestion.includes(rawClean)) {
      score += 100;
    } else if (normQuestion.includes(normalizedQuery)) {
      score += 80;
    }

    if (normKeywords.some((k) => k === rawClean || k === normalizedQuery)) {
      score += 70;
    } else if (normKeywords.some((k) => k.includes(rawClean) || (normalizedQuery.length >= 4 && k.includes(normalizedQuery)))) {
      score += 45;
    }

    for (const qt of queryTokens) {
      let tokenScore = 0;
      let matchedExact = false;
      let matchedConcept = false;

      if (questionTokens.has(qt)) {
        tokenScore += 18;
        matchedExact = true;
      } else if (keywordTokens.has(qt)) {
        tokenScore += 14;
        matchedExact = true;
      } else if (topicTokens.has(qt)) {
        tokenScore += 6;
        matchedExact = true;
      } else if (bodyTokens.has(qt)) {
        tokenScore += 4;
        matchedExact = true;
      } else {
        // Check synonym concept overlap only if exact token didn't hit
        const qtConcepts = TOKEN_TO_CONCEPTS.get(qt) ?? [];
        if (qtConcepts.some((c) => questionConcepts.has(c))) {
          tokenScore += 10;
          matchedConcept = true;
        } else if (qtConcepts.some((c) => keywordConcepts.has(c))) {
          tokenScore += 8;
          matchedConcept = true;
        } else if (qtConcepts.some((c) => topicConcepts.has(c))) {
          tokenScore += 3;
          matchedConcept = true;
        } else if (qtConcepts.some((c) => bodyConcepts.has(c))) {
          tokenScore += 2;
          matchedConcept = true;
        }
      }

      if (matchedExact || matchedConcept) {
        score += tokenScore;
        matchedTerms.push(qt);
        if (matchedExact) exactTokenHits++;
        else conceptHits++;
      }
    }

    const totalMatched = exactTokenHits + conceptHits;
    const coverage = totalMatched / queryTokens.length;

    // Require strong relevance so unrelated queries return 0 results
    const passesThreshold =
      queryTokens.length === 1
        ? exactTokenHits === 1 || (conceptHits === 1 && score >= 8)
        : queryTokens.length === 2
        ? totalMatched === 2 || (exactTokenHits === 1 && score >= 18)
        : coverage >= 0.6 && (exactTokenHits >= 1 || conceptHits >= 2);

    if (!passesThreshold || score <= 0) continue;

    // Coverage bonus rewards items that answer the full query rather than one generic term
    score += Math.round(coverage * 35);
    if (totalMatched === queryTokens.length) {
      score += 20;
    }

    results.push({ item, score, matchedTerms });
  }

  results.sort((a, b) => b.score - a.score);
  return results;
}
