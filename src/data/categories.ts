export type Level = 1 | 2 | 3;

export type Category = {
  /** stable route id – never change once published */
  slug: string;
  level: Level;
  name: string; // category key as in the CSV (used to match words)
  /** English display name when it differs from the key (Everybody Up sections) */
  label?: string;
  /** textbook pages (Everybody Up 1) */
  pages?: string;
  ka: string; // Georgian title
  /** accent colour, soft tint background, deep tone for text on tint */
  accent: string;
  soft: string;
  deep: string;
  /** illustrations from public/art/ui/: [main, small, small] */
  art: [string, string, string];
};

export const CATEGORIES: Category[] = [
  { slug: "colors", level: 1, name: "Colors", ka: "ფერები", accent: "#FF8D85", soft: "#FFEDEB", deep: "#B8443C", art: ["rainbow", "artist-palette", "sparkles"] },
  { slug: "food-drinks", level: 1, name: "Food & Drinks", ka: "საკვები და სასმელი", accent: "#FFB547", soft: "#FFF3DE", deep: "#9A5E00", art: ["red-apple", "banana", "strawberry"] },
  { slug: "animals", level: 1, name: "Animals", ka: "ცხოველები", accent: "#5FCFA4", soft: "#E3F7EF", deep: "#1F7A58", art: ["dog-face", "rabbit-face", "lion"] },
  { slug: "school", level: 1, name: "School", ka: "სკოლა", accent: "#80C7F4", soft: "#E6F4FD", deep: "#1F6C9E", art: ["backpack", "pencil", "open-book"] },
  { slug: "family", level: 1, name: "Family", ka: "ოჯახი", accent: "#F78FB3", soft: "#FDEBF2", deep: "#A8336A", art: ["people-hugging", "red-heart", "house-with-garden"] },
  { slug: "body", level: 1, name: "Body", ka: "სხეული", accent: "#FFA36C", soft: "#FFEFE4", deep: "#A6501A", art: ["raised-hand", "eye", "ear"] },
  { slug: "clothes", level: 1, name: "Clothes", ka: "ტანსაცმელი", accent: "#8B9CF4", soft: "#ECEFFE", deep: "#3D4DB0", art: ["t-shirt", "dress", "billed-cap"] },
  { slug: "weather-nature", level: 1, name: "Weather & Nature", ka: "ამინდი და ბუნება", accent: "#4FC3D6", soft: "#E1F5F8", deep: "#16707F", art: ["sun-behind-cloud", "deciduous-tree", "cherry-blossom"] },
  { slug: "actions", level: 1, name: "Actions", ka: "მოქმედებები", accent: "#B58CF0", soft: "#F2EBFD", deep: "#6A3FB0", art: ["person-running", "soccer-ball", "musical-notes"] },
  { slug: "home", level: 1, name: "Home", ka: "სახლი", accent: "#F2BE3A", soft: "#FFF6D9", deep: "#8A6400", art: ["house", "couch-and-lamp", "bed"] },
  { slug: "feelings", level: 1, name: "Feelings", ka: "გრძნობები", accent: "#FF7EA8", soft: "#FFE9F0", deep: "#B02E5B", art: ["grinning-face-with-big-eyes", "star-struck", "smiling-face-with-hearts"] },
  { slug: "toys-transport", level: 1, name: "Toys & Transport", ka: "სათამაშოები და ტრანსპორტი", accent: "#5BAEEB", soft: "#E4F1FC", deep: "#195E94", art: ["bicycle", "kite", "airplane"] },

  // ── Level 2 (IDs 121–240) ──
  { slug: "fruits-vegetables", level: 2, name: "Fruits & Vegetables", ka: "ხილი და ბოსტნეული", accent: "#7BCB5C", soft: "#EBF7E4", deep: "#3B7A22", art: ["watermelon", "grapes", "carrot"] },
  { slug: "wild-farm-animals", level: 2, name: "Wild & Farm Animals", ka: "გარეული და შინაური ცხოველები", accent: "#F2A33A", soft: "#FFF1DD", deep: "#8F5300", art: ["tiger-face", "cow-face", "duck"] },
  { slug: "places-in-town", level: 2, name: "Places in Town", ka: "ადგილები ქალაქში", accent: "#7FA7E8", soft: "#E8F0FC", deep: "#2F5BA3", art: ["classical-building", "hospital", "convenience-store"] },
  { slug: "transport-travel", level: 2, name: "Transport & Travel", ka: "ტრანსპორტი და მოგზაურობა", accent: "#4FB8C9", soft: "#E0F4F7", deep: "#146A78", art: ["luggage", "taxi", "world-map"] },
  { slug: "daily-activities", level: 2, name: "Daily Activities", ka: "ყოველდღიური საქმეები", accent: "#FFA36C", soft: "#FFEFE4", deep: "#A6501A", art: ["alarm-clock", "toothbrush", "sun-with-face"] },
  { slug: "sports-hobbies", level: 2, name: "Sports & Hobbies", ka: "სპორტი და ჰობი", accent: "#5FCFA4", soft: "#E3F7EF", deep: "#1F7A58", art: ["basketball", "goal-net", "paintbrush"] },
  { slug: "opposites", level: 2, name: "Opposites & Descriptions", ka: "საპირისპიროები და აღწერა", accent: "#B58CF0", soft: "#F2EBFD", deep: "#6A3FB0", art: ["whale", "mouse-face", "snail"] },
  { slug: "weather-seasons", level: 2, name: "Weather & Seasons", ka: "ამინდი და სეზონები", accent: "#6FC3E8", soft: "#E3F3FB", deep: "#1C6C91", art: ["snowman", "maple-leaf", "sun-with-face"] },
  { slug: "jobs-helpers", level: 2, name: "Jobs & Helpers", ka: "პროფესიები", accent: "#FF8D85", soft: "#FFEDEB", deep: "#B8443C", art: ["firefighter", "health-worker", "cook"] },
  { slug: "home-objects", level: 2, name: "Home Objects", ka: "ნივთები სახლში", accent: "#F2BE3A", soft: "#FFF6D9", deep: "#8A6400", art: ["mantelpiece-clock", "light-bulb", "mirror"] },
  { slug: "feelings-personality", level: 2, name: "Feelings & Personality", ka: "გრძნობები და ხასიათი", accent: "#FF7EA8", soft: "#FFE9F0", deep: "#B02E5B", art: ["hugging-face", "smiling-face-with-halo", "person-superhero"] },
  { slug: "nature-space", level: 2, name: "Nature & Space", ka: "ბუნება და კოსმოსი", accent: "#8B9CF4", soft: "#ECEFFE", deep: "#3D4DB0", art: ["ringed-planet", "astronaut", "snow-capped-mountain"] },

  // ── Level 3: Everybody Up 1 (2nd ed.) textbook word list, pp. 78–79 (IDs 1001–1205) ──
  { slug: "eu-hello", level: 3, name: "eu-hello", label: "Hello & Classroom", pages: "2–3", ka: "მისალმება და კლასი", accent: "#FF8D85", soft: "#FFEDEB", deep: "#B8443C", art: ["waving-hand", "speaking-head", "input-latin-letters"] },
  { slug: "eu-school", level: 3, name: "eu-school", label: "School & Shapes", pages: "4–11", ka: "სკოლა და ფორმები", accent: "#FFB547", soft: "#FFF3DE", deep: "#9A5E00", art: ["backpack", "pencil", "notebook"] },
  { slug: "eu-art", level: 3, name: "eu-art", label: "Art & Colors", pages: "12–19", ka: "ხატვა და ფერები", accent: "#5FCFA4", soft: "#E3F7EF", deep: "#1F7A58", art: ["artist-palette", "crayon", "paintbrush"] },
  { slug: "eu-sounds-1", level: 3, name: "eu-sounds-1", label: "Sounds 1", pages: "20", ka: "ბგერები 1", accent: "#80C7F4", soft: "#E6F4FD", deep: "#1F6C9E", art: ["beetle", "balloon", "sleeping-face"] },
  { slug: "eu-numbers", level: 3, name: "eu-numbers", label: "Numbers & Birthday", pages: "22–23", ka: "რიცხვები და დაბადების დღე", accent: "#F78FB3", soft: "#FDEBF2", deep: "#A8336A", art: ["input-numbers", "birthday-cake", "party-popper"] },
  { slug: "eu-toys", level: 3, name: "eu-toys", label: "Toys & Games", pages: "24–29", ka: "სათამაშოები და თამაში", accent: "#FFA36C", soft: "#FFEFE4", deep: "#A6501A", art: ["teddy-bear", "kite", "game-die"] },
  { slug: "eu-family", level: 3, name: "eu-family", label: "Family", pages: "30–31", ka: "ოჯახი", accent: "#8B9CF4", soft: "#ECEFFE", deep: "#3D4DB0", art: ["people-hugging", "woman", "man"] },
  { slug: "eu-food", level: 3, name: "eu-food", label: "Food", pages: "32–37", ka: "საჭმელი", accent: "#4FC3D6", soft: "#E1F5F8", deep: "#16707F", art: ["pizza", "cookie", "beverage-box"] },
  { slug: "eu-sounds-2", level: 3, name: "eu-sounds-2", label: "Sounds 2", pages: "38", ka: "ბგერები 2", accent: "#B58CF0", soft: "#F2EBFD", deep: "#6A3FB0", art: ["baseball", "bathtub", "world-map"] },
  { slug: "eu-nature", level: 3, name: "eu-nature", label: "Nature", pages: "40–41", ka: "ბუნება", accent: "#F2BE3A", soft: "#FFF6D9", deep: "#8A6400", art: ["national-park", "blossom", "deciduous-tree"] },
  { slug: "eu-playtime", level: 3, name: "eu-playtime", label: "Playtime", pages: "42–45", ka: "თამაშის დრო", accent: "#FF7EA8", soft: "#FFE9F0", deep: "#B02E5B", art: ["playground-slide", "person-biking", "kite"] },
  { slug: "eu-small-animals", level: 3, name: "eu-small-animals", label: "Small Animals", pages: "46–47", ka: "პატარა ცხოველები", accent: "#5BAEEB", soft: "#E4F1FC", deep: "#195E94", art: ["frog", "ant", "spider"] },
  { slug: "eu-zoo", level: 3, name: "eu-zoo", label: "At the Zoo", pages: "48–55", ka: "ზოოპარკში", accent: "#7BCB5C", soft: "#EBF7E4", deep: "#3B7A22", art: ["elephant", "giraffe", "lion"] },
  { slug: "eu-sounds-3", level: 3, name: "eu-sounds-3", label: "Sounds 3", pages: "56", ka: "ბგერები 3", accent: "#FF8D85", soft: "#FFEDEB", deep: "#B8443C", art: ["fox", "sun", "minibus"] },
  { slug: "eu-body", level: 3, name: "eu-body", label: "My Body & Face", pages: "58–61", ka: "სხეული და სახე", accent: "#FFB547", soft: "#FFF3DE", deep: "#9A5E00", art: ["raised-hand", "eye", "nose"] },
  { slug: "eu-habits", level: 3, name: "eu-habits", label: "Healthy Habits", pages: "61–65", ka: "ჯანსაღი ჩვევები", accent: "#5FCFA4", soft: "#E3F7EF", deep: "#1F7A58", art: ["toothbrush", "soap", "clapping-hands"] },
  { slug: "eu-adjectives", level: 3, name: "eu-adjectives", label: "Describing Words", pages: "66–69", ka: "აღწერითი სიტყვები", accent: "#80C7F4", soft: "#E6F4FD", deep: "#1F6C9E", art: ["whale", "mouse-face", "snail"] },
  { slug: "eu-transport", level: 3, name: "eu-transport", label: "Transportation", pages: "67–73", ka: "ტრანსპორტი", accent: "#F78FB3", soft: "#FDEBF2", deep: "#A8336A", art: ["bus", "locomotive", "sailboat"] },
  { slug: "eu-sounds-4", level: 3, name: "eu-sounds-4", label: "Sounds 4", pages: "74", ka: "ბგერები 4", accent: "#FFA36C", soft: "#FFEFE4", deep: "#A6501A", art: ["rose", "donkey", "bone"] },
];

export const LEVELS: { level: Level; ka: string; sub: string }[] = [
  { level: 1, ka: "დონე 1", sub: "პირველი 120 სიტყვა" },
  { level: 2, ka: "დონე 2", sub: "ახალი 120 სიტყვა" },
  { level: 3, ka: "Everybody Up 1", sub: "სახელმძღვანელოს სიტყვები" },
];

/** English display name of a category. */
export const catLabel = (c: Category) => c.label ?? c.name;
/** Level title, e.g. "დონე 2" or "Everybody Up 1". */
export const levelLabel = (level: Level) => LEVELS.find((l) => l.level === level)?.ka ?? `დონე ${level}`;

export const categoriesForLevel = (level: Level) => CATEGORIES.filter((c) => c.level === level);

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const categoryByName = (name: string) => CATEGORIES.find((c) => c.name === name);

/** CSS custom properties for a category, to be spread into `style`. */
export function categoryVars(c: Category): React.CSSProperties {
  return { "--accent": c.accent, "--soft": c.soft, "--deep": c.deep } as React.CSSProperties;
}
