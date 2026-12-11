// HitPay Christmas Party 2026 — solo game questions (phones answer at /party)
// Answers stay open until the host presses Stop answers (`window` is only a safety cap).
export type PartyQuestion = {
  id: string;
  round: string;
  title: string;
  kind: 'text' | 'choice' | 'buzz';
  prompt: string;
  answer: string;
  window: number; // seconds answers stay open
  hold: number | null; // seconds after close before auto-next (null = no auto-next)
  pts: number; // points for a correct answer (tiles: max, by speed)
  emoji?: string;
  left?: string;
  right?: string;
  choices?: number[];
  aliases?: string[];
};

export const PARTY_ROUNDS = ['R4 Tiles', 'R5 Survey', 'R6 Emoji', 'R7 Tune'] as const;

export const PARTY_PLAYERS: string[] = [
  "Aditya",
  "Agfa",
  "Almas",
  "Ban Korh",
  "Bell",
  "Bidya",
  "Carlos",
  "Joseph",
  "Joshua",
  "Jovelle",
  "Kok Pin",
  "Lana",
  "Maulana",
  "Michelle",
  "Mikaela",
  "Nitin",
  "Paul",
  "Paula",
  "Quang Anh",
  "Quy T",
  "Raymond",
  "Ria",
  "Rizqi",
  "Son",
  "Steph",
  "Taras",
  "Thaisa",
  "Thao Ha"
];

export const PARTY_QUESTIONS: PartyQuestion[] = [
  {
    "id": "tiles-0",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 1",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Raymond",
    "aliases": [
      "raymond",
      "ray"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-1",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 2",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Kok Pin",
    "aliases": [
      "kok pin",
      "kokpin",
      "kp"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-2",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 3",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Paula",
    "aliases": [
      "paula"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-3",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 4",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Maulana",
    "aliases": [
      "maulana"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-4",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 5",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Eve",
    "aliases": [
      "eve",
      "evelyn"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-5",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 6",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Joseph",
    "aliases": [
      "joseph",
      "josep"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-6",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 7",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Thao Ha",
    "aliases": [
      "thao"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-7",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 8",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Bell",
    "aliases": [
      "bell"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-8",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 9",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Nitin",
    "aliases": [
      "nitin"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-9",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 10",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Carlos",
    "aliases": [
      "carlos"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-10",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 11",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Mikaela",
    "aliases": [
      "mikaela",
      "mika"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-11",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 12",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Steph",
    "aliases": [
      "steph",
      "shi tong",
      "shitong"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-12",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 13",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Paul",
    "aliases": [
      "paul",
      "preetpall"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-13",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 14",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Lana",
    "aliases": [
      "lana"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-14",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 15",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Son",
    "aliases": [
      "son"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-15",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 16",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Rose",
    "aliases": [
      "rose"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-16",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 17",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Bidya",
    "aliases": [
      "bidya"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-17",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 18",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Taras",
    "aliases": [
      "taras"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-18",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 19",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Michelle",
    "aliases": [
      "michelle"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-19",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 20",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Quy T",
    "aliases": [
      "quy"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-20",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 21",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Thaisa",
    "aliases": [
      "thaisa"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-21",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 22",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Agfa",
    "aliases": [
      "agfa"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-22",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 23",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Rizqi",
    "aliases": [
      "rizqi"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-23",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 24",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Ryan",
    "aliases": [
      "ryan"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-24",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 25",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Almas",
    "aliases": [
      "almas"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-25",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 26",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Ban Korh",
    "aliases": [
      "ban korh",
      "bankorh",
      "bk"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "tiles-26",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 27",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Aditya",
    "aliases": [
      "aditya"
    ],
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "pair-0",
    "round": "R5 Survey",
    "title": "Survey Says · Question 1",
    "kind": "choice",
    "prompt": "How do you put on socks?",
    "left": "Right foot first",
    "right": "Left foot first",
    "choices": [
      75,
      88,
      13,
      25
    ],
    "answer": "A",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-1",
    "round": "R5 Survey",
    "title": "Survey Says · Question 2",
    "kind": "choice",
    "prompt": "Pineapple on pizza?",
    "left": "Yes",
    "right": "No",
    "choices": [
      16,
      72,
      98,
      28
    ],
    "answer": "B",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-2",
    "round": "R5 Survey",
    "title": "Survey Says · Question 3",
    "kind": "choice",
    "prompt": "Toilet paper",
    "left": "Over",
    "right": "Under",
    "choices": [
      10,
      4,
      90,
      20
    ],
    "answer": "C",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-3",
    "round": "R5 Survey",
    "title": "Survey Says · Question 4",
    "kind": "choice",
    "prompt": "Shower",
    "left": "Morning",
    "right": "Night",
    "choices": [
      3,
      46,
      98,
      13
    ],
    "answer": "B",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-4",
    "round": "R5 Survey",
    "title": "Survey Says · Question 5",
    "kind": "choice",
    "prompt": "Which goes in first?",
    "left": "Cereal first",
    "right": "Milk first",
    "choices": [
      90,
      80,
      2,
      10
    ],
    "answer": "A",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-5",
    "round": "R5 Survey",
    "title": "Survey Says · Question 6",
    "kind": "choice",
    "prompt": "Vacation",
    "left": "Bundled up like a burrito 🌯",
    "right": "Sunburned like a lobster 🦞",
    "choices": [
      92,
      17,
      9,
      83
    ],
    "answer": "D",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-6",
    "round": "R5 Survey",
    "title": "Survey Says · Question 7",
    "kind": "choice",
    "prompt": "Socks with sandals",
    "left": "Fashion",
    "right": "Crime",
    "choices": [
      72,
      88,
      16,
      28
    ],
    "answer": "A",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-7",
    "round": "R5 Survey",
    "title": "Survey Says · Question 8",
    "kind": "choice",
    "prompt": "Would you rather fight…",
    "left": "100 duck-sized horses",
    "right": "1 horse-sized duck",
    "choices": [
      16,
      5,
      95,
      46
    ],
    "answer": "D",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-8",
    "round": "R5 Survey",
    "title": "Survey Says · Question 9",
    "kind": "choice",
    "prompt": "Ketchup goes in the…",
    "left": "Pantry",
    "right": "Fridge",
    "choices": [
      5,
      95,
      58,
      42
    ],
    "answer": "C",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-9",
    "round": "R5 Survey",
    "title": "Survey Says · Question 10",
    "kind": "choice",
    "prompt": "Are you…",
    "left": "5 min early is on time!!",
    "right": "on time is on time!!",
    "choices": [
      70,
      50,
      16,
      88
    ],
    "answer": "B",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-10",
    "round": "R5 Survey",
    "title": "Survey Says · Question 11",
    "kind": "choice",
    "prompt": "Phone battery",
    "left": "Always at 100%",
    "right": "Living dangerously at 15%",
    "choices": [
      65,
      9,
      35,
      95
    ],
    "answer": "A",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-11",
    "round": "R5 Survey",
    "title": "Survey Says · Question 12",
    "kind": "choice",
    "prompt": "Is a hotdog a sandwich?",
    "left": "Yes",
    "right": "No",
    "choices": [
      88,
      5,
      61,
      39
    ],
    "answer": "D",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-12",
    "round": "R5 Survey",
    "title": "Survey Says · Question 13",
    "kind": "choice",
    "prompt": "Do you talk to your pets in a baby voice?",
    "left": "No",
    "right": "Yes",
    "choices": [
      5,
      46,
      30,
      98
    ],
    "answer": "B",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-13",
    "round": "R5 Survey",
    "title": "Survey Says · Question 14",
    "kind": "choice",
    "prompt": "Fries dipped in a sundae?",
    "left": "No",
    "right": "Yes",
    "choices": [
      84,
      5,
      50,
      95
    ],
    "answer": "C",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-14",
    "round": "R5 Survey",
    "title": "Survey Says · Question 15",
    "kind": "choice",
    "prompt": "Do you sing in the car when you're alone?",
    "left": "Yes",
    "right": "No",
    "choices": [
      5,
      83,
      98,
      17
    ],
    "answer": "B",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-15",
    "round": "R5 Survey",
    "title": "Survey Says · Question 16",
    "kind": "choice",
    "prompt": "Do you sleep with one foot out of the blanket?",
    "left": "Yes",
    "right": "No",
    "choices": [
      13,
      42,
      58,
      5
    ],
    "answer": "C",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-16",
    "round": "R5 Survey",
    "title": "Survey Says · Question 17",
    "kind": "choice",
    "prompt": "Tomato is a…",
    "left": "Fruit",
    "right": "Vegetable",
    "choices": [
      42,
      16,
      84,
      58
    ],
    "answer": "A",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "pair-17",
    "round": "R5 Survey",
    "title": "Survey Says · Question 18",
    "kind": "choice",
    "prompt": "During a zombie apocalypse, you would…",
    "left": "Survive 💪",
    "right": "Get eaten 🧟",
    "choices": [
      13,
      92,
      35,
      65
    ],
    "answer": "D",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "emoji-0",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 1",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🕷️🧑🕸️",
    "answer": "Spider-Man",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "emoji-1",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 2",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "❄️👸⛄",
    "answer": "Frozen",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "emoji-2",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 3",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🚢🧊💔",
    "answer": "Titanic",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "emoji-3",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 4",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🤠🚀🧸",
    "answer": "Toy Story",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "emoji-4",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 5",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🏠👦😱",
    "answer": "Home Alone",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "emoji-5",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 6",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🦁👑🌅",
    "answer": "The Lion King",
    "window": 3600,
    "hold": null,
    "pts": 2
  },
  {
    "id": "emoji-6",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 7",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🐠🔍🌊",
    "answer": "Finding Nemo",
    "window": 3600,
    "hold": null,
    "pts": 2
  },
  {
    "id": "emoji-7",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 8",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🦖🏝️🚙",
    "answer": "Jurassic Park",
    "window": 3600,
    "hold": null,
    "pts": 2
  },
  {
    "id": "emoji-8",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 9",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "💚😾🎄",
    "answer": "The Grinch",
    "window": 3600,
    "hold": null,
    "pts": 2
  },
  {
    "id": "emoji-9",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 10",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🧝🗽🎄",
    "answer": "Elf",
    "window": 3600,
    "hold": null,
    "pts": 2
  },
  {
    "id": "emoji-10",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 11",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🎅🚂🔔",
    "answer": "The Polar Express",
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "emoji-11",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 12",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🐀👨‍🍳🇫🇷",
    "answer": "Ratatouille",
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "emoji-12",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 13",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🎃💀🎄",
    "answer": "The Nightmare Before Christmas",
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "emoji-13",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 14",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🧙💍🌋",
    "answer": "The Lord of the Rings",
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "emoji-14",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 15",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🍫🏭🎫",
    "answer": "Charlie and the Chocolate Factory",
    "window": 3600,
    "hold": null,
    "pts": 3
  },
  {
    "id": "bonus-0",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Bonus",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🦸‍♂️🦸‍♀️🦸 🛡️🔨🕷️ 🤝😱 👨‍⚕️💚😈 📅💥🌍🔥",
    "answer": "Avengers: Doomsday",
    "window": 3600,
    "hold": null,
    "pts": 1
  },
  {
    "id": "tune-0",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 1",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "All I Want for Christmas Is You – Mariah Carey",
    "window": 3600,
    "hold": null,
    "pts": 0
  },
  {
    "id": "tune-1",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 2",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "Last Christmas – Wham!",
    "window": 3600,
    "hold": null,
    "pts": 0
  },
  {
    "id": "tune-2",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 3",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "Jingle Bell Rock – Bobby Helms",
    "window": 3600,
    "hold": null,
    "pts": 0
  },
  {
    "id": "tune-3",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 4",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "Rockin’ Around the Christmas Tree – Miley Cyrus (original: Brenda Lee)",
    "window": 3600,
    "hold": null,
    "pts": 0
  },
  {
    "id": "tune-4",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 5",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "Santa Tell Me – Ariana Grande",
    "window": 3600,
    "hold": null,
    "pts": 0
  },
  {
    "id": "tune-5",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 6",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "Have Yourself a Merry Little Christmas – The Jackson 5",
    "window": 3600,
    "hold": null,
    "pts": 0
  },
  {
    "id": "tune-6",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 7",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "It’s Beginning to Look a Lot Like Christmas – Michael Bublé",
    "window": 3600,
    "hold": null,
    "pts": 0
  },
  {
    "id": "tune-7",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 8",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "Underneath the Tree – Kelly Clarkson",
    "window": 3600,
    "hold": null,
    "pts": 0
  },
  {
    "id": "tune-8",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 9",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "Mistletoe – Justin Bieber",
    "window": 3600,
    "hold": null,
    "pts": 0
  },
  {
    "id": "tune-9",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 10",
    "kind": "buzz",
    "prompt": "Know it? Tap to sing!",
    "answer": "Christmas Tree Farm – Taylor Swift",
    "window": 3600,
    "hold": null,
    "pts": 0
  }
];

export const findQuestion = (id: string | null | undefined) => PARTY_QUESTIONS.find((q) => q.id === id) ?? null;

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');

/** Auto-check a typed answer. Tiles: any alias of the person. Emoji: the movie title (minor slips ok). */
export function isCorrect(q: PartyQuestion, answer: string): boolean {
  const a = norm(answer);
  if (!a) return false;
  if (q.kind === 'choice') return answer === q.answer;
  if (q.round === 'R4 Tiles') return (q.aliases ?? [q.answer]).some((x) => a.includes(norm(x)) && norm(x).length >= 2);
  if (q.round === 'R6 Emoji') {
    const t = norm(q.answer.replace(/^the\s+/i, ''));
    const main = norm(q.answer.split(':')[0].replace(/^the\s+/i, ''));
    return a.includes(t) || a.includes(main) || (t.includes(a) && a.length >= Math.max(4, t.length * 0.6));
  }
  return false;
}

/** Points a correct answer earns. Tiles pay by how many tiles were open when it was sent (one flips every 2s). */
export function pointsFor(q: PartyQuestion, answer: string, sentAt: number, openedAt: number | undefined): number {
  if (!isCorrect(q, answer)) return 0;
  if (q.round === 'R4 Tiles') {
    const open = Math.max(0, Math.floor((sentAt - (openedAt ?? sentAt)) / 2000));
    return open <= 3 ? 3 : open <= 6 ? 2 : 1;
  }
  return q.pts;
}
