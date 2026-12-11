// HitPay Christmas Party 2026 — solo game questions (phones answer at /party)
export type PartyQuestion = {
  id: string;
  round: string;
  title: string;
  kind: 'text' | 'choice';
  prompt: string;
  answer: string;
  emoji?: string;
  left?: string;
  right?: string;
  choices?: number[];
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
    "answer": "Raymond"
  },
  {
    "id": "tiles-1",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 2",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Kok Pin"
  },
  {
    "id": "tiles-2",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 3",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Paula"
  },
  {
    "id": "tiles-3",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 4",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Joseph"
  },
  {
    "id": "tiles-4",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 5",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Bell"
  },
  {
    "id": "tiles-5",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 6",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Mikaela"
  },
  {
    "id": "tiles-6",
    "round": "R4 Tiles",
    "title": "Puzzle Tiles · Photo 7",
    "kind": "text",
    "prompt": "Whose photo is it?",
    "answer": "Aditya"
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
    "answer": "A"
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
    "answer": "B"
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
    "answer": "C"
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
    "answer": "B"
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
    "answer": "A"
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
    "answer": "D"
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
    "answer": "A"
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
    "answer": "D"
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
    "answer": "C"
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
    "answer": "B"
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
    "answer": "A"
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
    "answer": "D"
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
    "answer": "B"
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
    "answer": "C"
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
    "answer": "B"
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
    "answer": "C"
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
    "answer": "A"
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
    "answer": "D"
  },
  {
    "id": "emoji-0",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 1",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🕷️🧑🕸️",
    "answer": "Spider-Man"
  },
  {
    "id": "emoji-1",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 2",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "❄️👸⛄",
    "answer": "Frozen"
  },
  {
    "id": "emoji-2",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 3",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🚢🧊💔",
    "answer": "Titanic"
  },
  {
    "id": "emoji-3",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 4",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🤠🚀🧸",
    "answer": "Toy Story"
  },
  {
    "id": "emoji-4",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 5",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🏠👦😱",
    "answer": "Home Alone"
  },
  {
    "id": "emoji-5",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 6",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🦁👑🌅",
    "answer": "The Lion King"
  },
  {
    "id": "emoji-6",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 7",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🐠🔍🌊",
    "answer": "Finding Nemo"
  },
  {
    "id": "emoji-7",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 8",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🦖🏝️🚙",
    "answer": "Jurassic Park"
  },
  {
    "id": "emoji-8",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 9",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "💚😾🎄",
    "answer": "The Grinch"
  },
  {
    "id": "emoji-9",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 10",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🧝🗽🎄",
    "answer": "Elf"
  },
  {
    "id": "emoji-10",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 11",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🎅🚂🔔",
    "answer": "The Polar Express"
  },
  {
    "id": "emoji-11",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 12",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🐀👨‍🍳🇫🇷",
    "answer": "Ratatouille"
  },
  {
    "id": "emoji-12",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 13",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🎃💀🎄",
    "answer": "The Nightmare Before Christmas"
  },
  {
    "id": "emoji-13",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 14",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🧙💍🌋",
    "answer": "The Lord of the Rings"
  },
  {
    "id": "emoji-14",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Movie 15",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🍫🏭🎫",
    "answer": "Charlie and the Chocolate Factory"
  },
  {
    "id": "bonus-0",
    "round": "R6 Emoji",
    "title": "Emoji Movie Night · Bonus",
    "kind": "text",
    "prompt": "Which movie is it?",
    "emoji": "🦸‍♂️🦸‍♀️🦸 🛡️🔨🕷️ 🤝😱 👨‍⚕️💚😈 📅💥🌍🔥",
    "answer": "Avengers: Doomsday"
  },
  {
    "id": "tune-0",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 1",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "All I Want for Christmas Is You – Mariah Carey"
  },
  {
    "id": "tune-1",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 2",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "Last Christmas – Wham!"
  },
  {
    "id": "tune-2",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 3",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "Jingle Bell Rock – Bobby Helms"
  },
  {
    "id": "tune-3",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 4",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "Rockin’ Around the Christmas Tree – Miley Cyrus (original: Brenda Lee)"
  },
  {
    "id": "tune-4",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 5",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "Santa Tell Me – Ariana Grande"
  },
  {
    "id": "tune-5",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 6",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "Have Yourself a Merry Little Christmas – The Jackson 5"
  },
  {
    "id": "tune-6",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 7",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "It’s Beginning to Look a Lot Like Christmas – Michael Bublé"
  },
  {
    "id": "tune-7",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 8",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "Underneath the Tree – Kelly Clarkson"
  },
  {
    "id": "tune-8",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 9",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "Mistletoe – Justin Bieber"
  },
  {
    "id": "tune-9",
    "round": "R7 Tune",
    "title": "Name That Tune · Song 10",
    "kind": "text",
    "prompt": "Song title and artist",
    "answer": "Christmas Tree Farm – Taylor Swift"
  }
];

export const findQuestion = (id: string | null | undefined) => PARTY_QUESTIONS.find((q) => q.id === id) ?? null;
