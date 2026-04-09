export type WordLevel = "kids" | "adults" | "qa-special";

export type WordItem = {
  word: string;
  meaning: string;
  level: WordLevel;
  difficulty: number;
  category: "animal" | "fruit" | "school" | "home" | "color" | "nature";
  example: string;
  emoji: string;
};

export const MAX_LEVEL = 50;
const RECENT_MEMORY_SIZE = 200;
const LEVEL_MEMORY_SIZE = 5000;
const IMMEDIATE_REPEAT_GUARD = 24;

const BASE_WORDS: WordItem[] = [
  { word: "BOOK", meaning: "Something we read to learn.", level: "kids", difficulty: 1, category: "school", example: "I read my book every day.", emoji: "📘" },
  { word: "STAR", meaning: "A bright light in the sky at night.", level: "kids", difficulty: 1, category: "nature", example: "I can see one star.", emoji: "⭐" },
  { word: "TREE", meaning: "A tall plant with a trunk.", level: "kids", difficulty: 1, category: "nature", example: "The tree is very tall.", emoji: "🌳" },
  { word: "BLUE", meaning: "The color of a clear sky.", level: "kids", difficulty: 1, category: "color", example: "My bag is blue.", emoji: "🟦" },
  { word: "FROG", meaning: "A small animal that can jump.", level: "kids", difficulty: 1, category: "animal", example: "The frog jumps fast.", emoji: "🐸" },
  { word: "APPLE", meaning: "A sweet fruit you can eat.", level: "kids", difficulty: 2, category: "fruit", example: "I eat an apple at lunch.", emoji: "🍎" },
  { word: "MANGO", meaning: "A juicy orange fruit.", level: "kids", difficulty: 2, category: "fruit", example: "Mango juice tastes good.", emoji: "🥭" },
  { word: "PANDA", meaning: "A black and white bear.", level: "kids", difficulty: 2, category: "animal", example: "The panda eats bamboo.", emoji: "🐼" },
  { word: "CHAIR", meaning: "A seat for one person.", level: "kids", difficulty: 2, category: "home", example: "I sit on the chair.", emoji: "🪑" },
  { word: "RIVER", meaning: "Water that flows across land.", level: "kids", difficulty: 2, category: "nature", example: "Fish swim in the river.", emoji: "🏞️" },
  { word: "BANANA", meaning: "A long yellow fruit.", level: "kids", difficulty: 3, category: "fruit", example: "The banana is soft and sweet.", emoji: "🍌" },
  { word: "RABBIT", meaning: "A small animal with long ears.", level: "kids", difficulty: 3, category: "animal", example: "The rabbit runs in the grass.", emoji: "🐰" },
  { word: "PENCIL", meaning: "A tool we use to write.", level: "kids", difficulty: 3, category: "school", example: "I write with a pencil.", emoji: "✏️" },
  { word: "WINDOW", meaning: "An opening that lets light in.", level: "kids", difficulty: 3, category: "home", example: "I open the window in the morning.", emoji: "🪟" },
  { word: "GARDEN", meaning: "A place where plants grow.", level: "kids", difficulty: 3, category: "nature", example: "Flowers grow in the garden.", emoji: "🌻" },
  { word: "SUN", meaning: "The bright light in the daytime sky.", level: "kids", difficulty: 1, category: "nature", example: "The sun feels warm.", emoji: "☀️" },
  { word: "MOON", meaning: "We see it in the night sky.", level: "kids", difficulty: 1, category: "nature", example: "The moon looks round.", emoji: "🌙" },
  { word: "RED", meaning: "The color of a ripe apple.", level: "kids", difficulty: 1, category: "color", example: "My hat is red.", emoji: "🟥" },
  { word: "PINK", meaning: "A light, soft color.", level: "kids", difficulty: 1, category: "color", example: "The flower is pink.", emoji: "🌸" },
  { word: "DOG", meaning: "A friendly pet that barks.", level: "kids", difficulty: 1, category: "animal", example: "The dog wags its tail.", emoji: "🐶" },
  { word: "CAT", meaning: "A small pet that says meow.", level: "kids", difficulty: 1, category: "animal", example: "The cat likes milk.", emoji: "🐱" },
  { word: "BIRD", meaning: "An animal that can fly.", level: "kids", difficulty: 1, category: "animal", example: "The bird sings in the tree.", emoji: "🐦" },
  { word: "FISH", meaning: "An animal that lives in water.", level: "kids", difficulty: 1, category: "animal", example: "The fish swims fast.", emoji: "🐟" },
  { word: "DESK", meaning: "A table where we study.", level: "kids", difficulty: 1, category: "school", example: "My books are on the desk.", emoji: "🪑" },
  { word: "DOOR", meaning: "We open it to go in or out.", level: "kids", difficulty: 1, category: "home", example: "Please close the door.", emoji: "🚪" },
  { word: "GRAPE", meaning: "Small round fruits in a bunch.", level: "kids", difficulty: 2, category: "fruit", example: "Grapes are juicy.", emoji: "🍇" },
  { word: "ORANGE", meaning: "A round citrus fruit.", level: "kids", difficulty: 2, category: "fruit", example: "Orange juice is sweet.", emoji: "🍊" },
  { word: "LEMON", meaning: "A sour yellow fruit.", level: "kids", difficulty: 2, category: "fruit", example: "Lemon tastes sour.", emoji: "🍋" },
  { word: "CLOUD", meaning: "White fluff in the sky.", level: "kids", difficulty: 2, category: "nature", example: "The cloud looks soft.", emoji: "☁️" },
  { word: "BRIDGE", meaning: "A path over water or a road.", level: "kids", difficulty: 2, category: "nature", example: "We walk on the bridge.", emoji: "🌉" },
  { word: "TIGER", meaning: "A big cat with stripes.", level: "kids", difficulty: 2, category: "animal", example: "The tiger runs fast.", emoji: "🐯" },
  { word: "MOUSE", meaning: "A tiny animal with a long tail.", level: "kids", difficulty: 2, category: "animal", example: "The mouse is quiet.", emoji: "🐭" },
  { word: "SHEEP", meaning: "A farm animal with soft wool.", level: "kids", difficulty: 2, category: "animal", example: "The sheep says baa.", emoji: "🐑" },
  { word: "PLATE", meaning: "We put food on it.", level: "kids", difficulty: 2, category: "home", example: "The plate is clean.", emoji: "🍽️" },
  { word: "CLOCK", meaning: "It tells us the time.", level: "kids", difficulty: 2, category: "home", example: "The clock says noon.", emoji: "🕐" },
  { word: "PLANET", meaning: "A big world in space.", level: "kids", difficulty: 3, category: "nature", example: "Earth is our planet.", emoji: "🪐" },
  { word: "FLOWER", meaning: "A pretty plant with petals.", level: "kids", difficulty: 3, category: "nature", example: "The flower smells nice.", emoji: "🌼" },
  { word: "CASTLE", meaning: "A big old building with towers.", level: "kids", difficulty: 3, category: "home", example: "The castle is tall.", emoji: "🏰" },
  { word: "MARKER", meaning: "A colorful pen for drawing.", level: "kids", difficulty: 3, category: "school", example: "I draw with a marker.", emoji: "🖍️" },
  { word: "RULER", meaning: "A tool that measures length.", level: "kids", difficulty: 3, category: "school", example: "I use a ruler in class.", emoji: "📏" },
  { word: "TURTLE", meaning: "A slow animal with a shell.", level: "kids", difficulty: 3, category: "animal", example: "The turtle walks slowly.", emoji: "🐢" },
  { word: "MONKEY", meaning: "An animal that likes to climb.", level: "kids", difficulty: 3, category: "animal", example: "The monkey swings on trees.", emoji: "🐵" },
  { word: "COCONUT", meaning: "A hard fruit with milk inside.", level: "kids", difficulty: 3, category: "fruit", example: "Coconut water is cool.", emoji: "🥥" },
  { word: "PINEAPPLE", meaning: "A tropical fruit with spiky skin.", level: "kids", difficulty: 3, category: "fruit", example: "Pineapple is sweet and tangy.", emoji: "🍍" },
  { word: "UMBRELLA", meaning: "We use it to stay dry in the rain.", level: "kids", difficulty: 3, category: "home", example: "I open my umbrella when it rains.", emoji: "☂️" },
  { word: "GIRAFFE", meaning: "A tall animal with a long neck.", level: "kids", difficulty: 3, category: "animal", example: "The giraffe eats leaves from trees.", emoji: "🦒" },
  { word: "ZEBRA", meaning: "An animal with black and white stripes.", level: "kids", difficulty: 3, category: "animal", example: "The zebra runs in the savannah.", emoji: "🦓" },
  { word: "ELEPHANT", meaning: "A huge animal with a trunk.", level: "kids", difficulty: 3, category: "animal", example: "The elephant is the largest land animal.", emoji: "🐘" },
  
];

const shuffle = <T,>(words: T[]) => {
  const copy = [...words];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const categorizeWord = (word: string): WordItem["category"] => {
  if (word.length <= 4) return "color";
  if (word.length <= 5) return "animal";
  if (word.length <= 6) return "fruit";
  if (word.length <= 7) return "school";
  if (word.length <= 8) return "home";
  return "nature";
};

const categoryEmoji: Record<WordItem["category"], string> = {
  animal: "🐾",
  fruit: "🍎",
  school: "📘",
  home: "🏠",
  color: "🎨",
  nature: "🌿",
};

const recentWordsQueue: string[] = [];
const recentWordsSet = new Set<string>();
const recentWordsByLevelQueue = new Map<number, string[]>();
const recentWordsByLevelSet = new Map<number, Set<string>>();
const recentShownQueue: string[] = [];
const recentShownSet = new Set<string>();

const rememberWords = (words: string[], level: number) => {
  for (const word of words) {
    if (recentWordsSet.has(word)) continue;
    recentWordsQueue.push(word);
    recentWordsSet.add(word);
  }

  while (recentWordsQueue.length > RECENT_MEMORY_SIZE) {
    const oldest = recentWordsQueue.shift();
    if (oldest) recentWordsSet.delete(oldest);
  }

  if (!recentWordsByLevelQueue.has(level)) recentWordsByLevelQueue.set(level, []);
  if (!recentWordsByLevelSet.has(level)) recentWordsByLevelSet.set(level, new Set<string>());

  const levelQueue = recentWordsByLevelQueue.get(level)!;
  const levelSet = recentWordsByLevelSet.get(level)!;
  for (const word of words) {
    if (levelSet.has(word)) continue;
    levelQueue.push(word);
    levelSet.add(word);
  }

  while (levelQueue.length > LEVEL_MEMORY_SIZE) {
    const oldest = levelQueue.shift();
    if (oldest) levelSet.delete(oldest);
  }

  for (const word of words) {
    if (recentShownSet.has(word)) continue;
    recentShownQueue.push(word);
    recentShownSet.add(word);
  }

  while (recentShownQueue.length > IMMEDIATE_REPEAT_GUARD) {
    const oldest = recentShownQueue.shift();
    if (oldest) recentShownSet.delete(oldest);
  }
};

const getDifficultyForLevel = (level: number) => Math.min(10, Math.max(1, Math.floor((level - 1) / 5) + 1));

const getLengthRangeForDifficulty = (difficulty: number) => {
  const min = Math.min(3 + Math.floor((difficulty - 1) / 2), 10);
  const max = Math.min(min + 3, 12);
  return { min, max };
};

const toWebWordItem = (rawWord: string, difficulty: number): WordItem => {
  const word = rawWord.toUpperCase();
  const category = categorizeWord(word);
  return {
    word,
    level: "kids",
    difficulty,
    category,
    emoji: categoryEmoji[category],
    meaning: "A new word to learn and practice.",
    example: `Can you spell ${word.toLowerCase()}?`,
  };
};

const getLocalPoolForDifficulty = (difficulty: number): WordItem[] => {
  const { min, max } = getLengthRangeForDifficulty(difficulty);
  const pool = BASE_WORDS.filter((item) => item.level === "kids" && item.word.length >= min && item.word.length <= max);
  return pool.length > 0 ? pool : BASE_WORDS.filter((item) => item.level === "kids");
};

const fetchWebWords = async (size: number, difficulty: number): Promise<WordItem[]> => {
  const { min, max } = getLengthRangeForDifficulty(difficulty);
  const topicGroups = [
    "kids,school",
    "animals,nature",
    "fruits,food",
    "colors,learning",
    "science,space",
  ];
  const randomizedTopics = shuffle(topicGroups);
  const collected: Array<{ word?: string }> = [];

  for (const topics of randomizedTopics) {
    try {
      const response = await fetch(`https://api.datamuse.com/words?topics=${topics}&max=200`);
      if (!response.ok) continue;
      const data = (await response.json()) as Array<{ word?: string }>;
      collected.push(...data);
      if (collected.length >= size * 8) break;
    } catch {
      // Ignore topic failures and keep trying.
    }
  }

  if (collected.length === 0) throw new Error("Word API request failed");

  const seen = new Set<string>();
  const items: WordItem[] = [];
  for (const entry of shuffle(collected)) {
    const candidate = (entry.word ?? "").trim().toUpperCase();
    if (!candidate) continue;
    if (!/^[A-Z]+$/.test(candidate)) continue;
    if (candidate.length < min || candidate.length > max) continue;
    if (seen.has(candidate)) continue;
    seen.add(candidate);
    items.push(toWebWordItem(candidate, difficulty));
    if (items.length >= size) break;
  }
  return items;
};

type GenerateWordBatchOptions = {
  excludeWords?: Iterable<string>;
};

// Web-first batch generation with local fallback.
export const generateWordBatch = async (
  size = 20,
  level = 1,
  options: GenerateWordBatchOptions = {}
): Promise<WordItem[]> => {
  if (size <= 0) return [];

  const difficulty = getDifficultyForLevel(level);
  const explicitExcludedSet = new Set(
    Array.from(options.excludeWords ?? [], (word) => word.trim().toUpperCase()).filter(Boolean)
  );
  const localPool = [
    ...getLocalPoolForDifficulty(Math.max(1, difficulty - 1)),
    ...getLocalPoolForDifficulty(difficulty),
    ...getLocalPoolForDifficulty(Math.min(10, difficulty + 1)),
  ];
  const merged: WordItem[] = [];
  const seen = new Set<string>();
  const levelRecentSet = recentWordsByLevelSet.get(level) ?? new Set<string>();

  const isFreshEnough = (word: string) =>
    !explicitExcludedSet.has(word) &&
    !recentShownSet.has(word) &&
    !recentWordsSet.has(word) &&
    !levelRecentSet.has(word) &&
    !seen.has(word);

  try {
    const webWords = await fetchWebWords(size, difficulty);
    for (const item of webWords) {
      if (isFreshEnough(item.word)) {
        seen.add(item.word);
        merged.push(item);
      }
      if (merged.length >= size) break;
    }
  } catch {
    // Fall back silently to local words.
  }

  // A) First pass: prefer unique local words.
  for (const item of shuffle(localPool)) {
    if (merged.length >= size) break;
    if (!isFreshEnough(item.word)) continue;
    seen.add(item.word);
    merged.push({ ...item, difficulty });
  }

  // If memory filtering is too strict, relax in steps before duplicates.
  if (merged.length < size) {
    for (const item of shuffle(localPool)) {
      if (merged.length >= size) break;
      if (explicitExcludedSet.has(item.word)) continue;
      if (seen.has(item.word)) continue;
      if (recentShownSet.has(item.word)) continue;
      seen.add(item.word);
      merged.push({ ...item, difficulty });
    }
  }

  if (merged.length < size) {
    for (const item of shuffle(localPool)) {
      if (merged.length >= size) break;
      if (explicitExcludedSet.has(item.word)) continue;
      if (seen.has(item.word)) continue;
      seen.add(item.word);
      merged.push({ ...item, difficulty });
    }
  }

  const finalBatch = shuffle(merged).slice(0, size);
  rememberWords(finalBatch.map((item) => item.word), level);
  return finalBatch;
};

// Backward compatibility for existing imports.
export const WORD_DATA = BASE_WORDS;