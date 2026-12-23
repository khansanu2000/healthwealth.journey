import { SITE_CONFIG } from '../config/siteConfig';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  focus: string;
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface DailyHabit {
  number: string;
  title: string;
  detail: string;
  practicalExample: string;
}

export interface SkinFoodItem {
  foods: string;
  nutrient: string;
}

export interface NutritionTip {
  id: string;
  category: string;
  title: string;
  summary: string;
  actionPoint: string;
  image: string;
  imageAlt: string;
  skinHighlights?: SkinFoodItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ThaliOption {
  id: string;
  label: string;
  note: string;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  nonVeg?: boolean;
}

export type MealCategory = 'All' | 'Breakfast' | 'Lunch' | 'Snack' | 'Dinner';

export interface FoodIdea {
  id: string;
  meal: Exclude<MealCategory, 'All'>;
  title: string;
  description: string;
  vegetarian: boolean;
  highlights: string;
  image?: string;
  imageAlt?: string;
  placeholderLabel?: string;
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Build Thali', href: '#thali' },
  { label: 'Food Ideas', href: '#food-ideas' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const THALI_PRODUCE_OPTIONS: ThaliOption[] = [
  { id: 'bhindi', label: 'Bhindi', note: 'Lightly sautéed okra sabzi', unit: '1 katori', calories: 95, protein: 2.2, carbs: 10, fat: 5.2 },
  { id: 'palak', label: 'Palak', note: 'Iron-rich leafy spinach', unit: '1 katori', calories: 85, protein: 3.5, carbs: 6.5, fat: 5 },
  { id: 'lauki', label: 'Lauki', note: 'Cooling bottle gourd sabzi', unit: '1 katori', calories: 75, protein: 1.5, carbs: 7.5, fat: 4.2 },
  { id: 'cucumber', label: 'Cucumber', note: 'Crisp kachumber salad', unit: '1 bowl', calories: 30, protein: 1.2, carbs: 6, fat: 0.2 },
  { id: 'guava', label: 'Guava', note: 'Fresh seasonal fruit', unit: '1 medium', calories: 68, protein: 2.5, carbs: 14, fat: 0.9 },
];

export const THALI_PROTEIN_OPTIONS: ThaliOption[] = [
  { id: 'dal', label: 'Dal', note: 'Homestyle lentil bowl', unit: '1 katori', calories: 150, protein: 7.5, carbs: 20, fat: 4.5 },
  { id: 'rajma', label: 'Rajma', note: 'Red kidney beans curry', unit: '1 katori', calories: 185, protein: 8.5, carbs: 27, fat: 4.8 },
  { id: 'chana', label: 'Chana', note: 'Chickpea sabzi or sundal', unit: '1 katori', calories: 210, protein: 9, carbs: 30, fat: 6 },
  { id: 'paneer', label: 'Paneer', note: 'Lightly tossed cottage cheese', unit: '100 g', calories: 265, protein: 18, carbs: 4, fat: 20 },
  { id: 'curd', label: 'Curd', note: 'Fresh plain dahi katori', unit: '1 katori', calories: 95, protein: 5, carbs: 7, fat: 5 },
  { id: 'sprouts', label: 'Sprouts', note: 'Moong or matki sprouts', unit: '1 katori', calories: 90, protein: 7, carbs: 15, fat: 0.5 },
  { id: 'eggs', label: 'Boiled Eggs', note: 'Simple high-protein side', unit: '2 eggs', calories: 156, protein: 12.6, carbs: 1.2, fat: 10.6, nonVeg: true },
  { id: 'egg-bhurji', label: 'Egg Bhurji', note: 'Spiced scrambled eggs', unit: '2 eggs', calories: 195, protein: 13, carbs: 4, fat: 14, nonVeg: true },
  { id: 'grilled-chicken', label: 'Grilled Chicken', note: 'Lightly spiced breast pieces', unit: '100 g', calories: 165, protein: 28, carbs: 1, fat: 5, nonVeg: true },
  { id: 'chicken-curry', label: 'Chicken Curry', note: 'Home-style light gravy', unit: '1 katori', calories: 225, protein: 22, carbs: 6, fat: 12.5, nonVeg: true },
  { id: 'fish', label: 'Fish Curry', note: 'Home-style fish piece & gravy', unit: '100 g', calories: 175, protein: 21, carbs: 2, fat: 9, nonVeg: true },
  { id: 'prawns', label: 'Prawns Masala', note: 'Lightly sautéed prawns', unit: '100 g', calories: 145, protein: 20, carbs: 3, fat: 5.5, nonVeg: true },
];

export const THALI_GRAIN_OPTIONS: ThaliOption[] = [
  { id: 'roti', label: 'Roti', note: 'Whole wheat phulka', unit: '2 rotis', calories: 200, protein: 6, carbs: 40, fat: 1.6 },
  { id: 'rice', label: 'Rice', note: 'Steamed or hand-pounded', unit: '1 katori', calories: 195, protein: 4, carbs: 42, fat: 0.5 },
  { id: 'jowar', label: 'Jowar', note: 'Sorghum millet bhakri', unit: '1 bhakri', calories: 110, protein: 3.2, carbs: 22, fat: 0.7 },
  { id: 'bajra', label: 'Bajra', note: 'Pearl millet roti', unit: '1 roti', calories: 120, protein: 3.5, carbs: 21.5, fat: 1.5 },
  { id: 'ragi', label: 'Ragi', note: 'Finger millet roti or mudde', unit: '1 roti', calories: 105, protein: 2.6, carbs: 21.5, fat: 0.6 },
];

export const FOOD_IDEA_FILTERS: MealCategory[] = [
  'All',
  'Breakfast',
  'Lunch',
  'Snack',
  'Dinner',
];

export const FOOD_IDEAS: FoodIdea[] = [
  {
    id: 'poha',
    meal: 'Breakfast',
    title: 'Vegetable Poha',
    description:
      'Flattened rice cooked with turmeric, peas, onions, curry leaves, roasted peanuts, and a squeeze of fresh lime.',
    vegetarian: true,
    highlights: 'Quick home breakfast · Add sprouts or curd on the side',
    image: SITE_CONFIG.images.foodBreakfast,
    imageAlt: 'Home-style turmeric yellow vegetable poha with green peas, peanuts, coriander, and lime beside idli with sambar',
  },
  {
    id: 'idli-sambar',
    meal: 'Breakfast',
    title: 'Idli with Sambar',
    description:
      'Soft steamed rice-lentil cakes paired with vegetable-rich lentil sambar for a light, comforting morning meal.',
    vegetarian: true,
    highlights: 'Fermented classic · Pairs well with coconut or mint chutney',
    placeholderLabel: 'Image placeholder · Idli with sambar',
  },
  {
    id: 'moong-chilla',
    meal: 'Breakfast',
    title: 'Moong Dal Chilla',
    description:
      'Savory yellow lentil pancakes folded with grated vegetables, ginger, and coriander, served with green chutney or curd.',
    vegetarian: true,
    highlights: 'Lentil-based start · Vegetarian protein option',
    placeholderLabel: 'Image placeholder · Moong dal chilla',
  },
  {
    id: 'lunch-thali',
    meal: 'Lunch',
    title: 'Roti, Dal, Sabzi & Curd',
    description:
      'Two whole wheat rotis alongside homestyle yellow dal, a seasonal vegetable sabzi like bhindi or lauki, cucumber salad, and plain curd.',
    vegetarian: true,
    highlights: 'Balanced Indian thali · Home-cooked staple',
    image: SITE_CONFIG.images.foodLunch,
    imageAlt: 'Balanced Indian home lunch with two whole wheat rotis, yellow dal tadka, sautéed bhindi sabzi, cucumber slices, and fresh plain curd',
  },
  {
    id: 'evening-snack',
    meal: 'Snack',
    title: 'Roasted Chana, Buttermilk & Fruit',
    description:
      'Crisp roasted chana with a cooling glass of spiced buttermilk (chaas) and fresh seasonal fruit like guava to bridge the afternoon gap.',
    vegetarian: true,
    highlights: 'Light mid-day pairing · Hydrating & crunchy',
    image: SITE_CONFIG.images.foodSnack,
    imageAlt: 'Terracotta bowl of roasted chana beside a chilled glass of spiced buttermilk and fresh sliced guava',
  },
  {
    id: 'khichdi',
    meal: 'Dinner',
    title: 'Vegetable Khichdi with Curd',
    description:
      'Warm one-pot moong dal and rice khichdi simmered with seasonal vegetables, served with fresh plain curd and cucumber slices.',
    vegetarian: true,
    highlights: 'Easy evening meal · Comforting and simple',
    image: SITE_CONFIG.images.foodDinner,
    imageAlt: 'Warm bowl of home-style yellow vegetable moong dal khichdi served with fresh plain curd and sliced cucumber',
  },
  {
    id: 'jowar-roti',
    meal: 'Dinner',
    title: 'Jowar Roti with Sabzi',
    description:
      'Freshly made sorghum millet bhakri paired with palak, lauki, or mixed vegetable sabzi and a bowl of dal or curd.',
    vegetarian: true,
    highlights: 'Millet-focused dinner · Add dal, paneer, or egg bhurji',
    placeholderLabel: 'Image placeholder · Jowar roti with sabzi',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Personalised Nutrition Coaching',
    description:
      'One-on-one support built around your workday, family meals, food preferences, and energy needs. We focus on steady habits you can maintain beyond a few weeks.',
    focus: 'Ongoing guidance · Habit building',
    featured: true,
  },
  {
    number: '02',
    title: 'Fat Loss',
    description:
      'A balanced, non-extreme approach to reducing body fat through sensible portions, protein-rich Indian meals, and consistent routines without crash diets.',
    focus: 'Sustainable portions · Everyday foods',
  },
  {
    number: '03',
    title: 'Muscle Gain',
    description:
      'Structured eating to support strength training, covering adequate protein, smart meal timing, and realistic balance for your body and schedule.',
    focus: 'Protein planning · Recovery support',
  },
  {
    number: '04',
    title: 'Healthy Lifestyle',
    description:
      'Practical routines around meal regularity, hydration, movement, and sleep so healthy eating feels natural even during busy Mumbai weeks.',
    focus: 'Routine balance · Long-term habits',
  },
  {
    number: '05',
    title: 'Customised Diet Plans',
    description:
      'Tailored meal frameworks adapted to vegetarian, non-vegetarian, or home-style Indian kitchens, with simple swaps for tiffins, eating out, and travel.',
    focus: 'Flexible meals · Home-cooked focus',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Send a message',
    description:
      'Reach out on WhatsApp or Instagram with your goal and a time that suits you for a chat.',
  },
  {
    number: '02',
    title: 'Consultation',
    description:
      'We discuss your current eating habits, daily schedule, likes, dislikes, and practical challenges.',
  },
  {
    number: '03',
    title: 'Your plan',
    description:
      'Receive a personalised, straightforward nutrition approach designed around real food you actually enjoy.',
  },
  {
    number: '04',
    title: 'Follow-up',
    description:
      'Check in regularly to review progress, adjust portions or meal ideas, and keep your momentum steady.',
  },
];

export const DAILY_HABITS: DailyHabit[] = [
  {
    number: '01',
    title: 'Stay hydrated',
    detail:
      'Keep a refillable bottle nearby and sip water steadily through the day instead of waiting until you feel very thirsty.',
    practicalExample: 'Start your morning with a glass of water before chai or coffee.',
  },
  {
    number: '02',
    title: 'Fill half your plate with fruits and vegetables',
    detail:
      'Colourful produce adds fibre, water, vitamins, and crunch—helping everyday Indian meals feel more satisfying and balanced.',
    practicalExample: 'Pair lunch and dinner with bhindi, palak, lauki, kachumber salad, or guava.',
  },
  {
    number: '03',
    title: 'Include protein in every meal',
    detail:
      'Spreading protein across breakfast, lunch, and dinner helps keep hunger steady and supports muscle maintenance.',
    practicalExample: 'Include dal, rajma, chana, paneer, curd, sprouts, eggs, fish, or chicken.',
  },
  {
    number: '04',
    title: 'Move for at least 30 minutes',
    detail:
      'Regular daily movement supports mood, digestion, and stamina. It does not have to mean hours in a gym.',
    practicalExample: 'Take a brisk evening walk, stretch at home, cycle, or follow a short strength routine.',
  },
  {
    number: '05',
    title: 'Sleep 7–8 hours',
    detail:
      'Restful sleep influences appetite signals, food choices, and daytime energy more than most people realise.',
    practicalExample: 'Set a calm wind-down cue and dim screens 30 minutes before bed.',
  },
];

export const NUTRITION_TIPS: NutritionTip[] = [
  {
    id: 'hydration',
    category: 'Hydration',
    title: 'Make water easy to reach in Mumbai weather',
    summary:
      'Warm, humid days quietly increase fluid needs. Relying only on thirst can leave you feeling sluggish by mid-afternoon.',
    actionPoint: 'Keep one bottle at your desk and sip plain water or unsweetened chaas alongside meals.',
    image: SITE_CONFIG.images.tipHydration,
    imageAlt: 'Glass carafe and tumbler of fresh water infused with cucumber ribbons, mint leaves, and lime',
  },
  {
    id: 'skin-foods',
    category: 'Skin-friendly foods',
    title: 'Everyday Indian foods that support skin wellness',
    summary:
      'A varied plate with whole fruits, nuts, seeds, lentils, and curd provides nutrients that contribute to overall skin health as part of a balanced diet.',
    actionPoint: 'Rotate these accessible staples through your week—no fancy imported powders needed.',
    image: SITE_CONFIG.images.tipSkinFoods,
    imageAlt: 'Bowls of fresh green amla, pink guava slices, almonds, sunflower seeds, yellow moong dal, and plain curd on warm linen',
    skinHighlights: [
      { foods: 'Amla & guava', nutrient: 'Vitamin C' },
      { foods: 'Almonds & sunflower seeds', nutrient: 'Vitamin E' },
      { foods: 'Dal & curd', nutrient: 'Protein' },
    ],
  },
  {
    id: 'one-meal',
    category: 'Everyday balance',
    title: 'Better choices, one Indian meal at a time',
    summary:
      'You do not need to overhaul your entire kitchen overnight. Upgrading a single recurring meal builds confidence without stress.',
    actionPoint: 'Pick one meal today—add a bowl of dal or curd and an extra serving of sabzi or salad.',
    image: SITE_CONFIG.images.tipBalancedPlate,
    imageAlt: 'Balanced Indian home-cooked meal with cucumber-tomato salad, green beans sabzi, dal, paneer, and whole wheat chapati',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-is-it-for',
    question: 'Who is nutrition coaching for?',
    answer:
      'Coaching is designed for adults who want to lose fat, gain muscle, or simply eat better without strict crash diets. Whether you work long hours, carry a tiffin, or eat home-cooked Indian meals, the focus is on practical habits that fit your real life.',
  },
  {
    id: 'how-to-book',
    question: 'How do I book a consultation?',
    answer:
      'You can send a message directly on WhatsApp using any booking button or the form below, or reach out via Instagram at @healthwealth.journey. Share your goal and preferred time, and Selwyn will reply to arrange your consultation.',
  },
  {
    id: 'personalised-plans',
    question: 'Are the nutrition plans personalised?',
    answer:
      'Yes. Rather than handing out a fixed template, every plan is shaped around your food preferences (vegetarian, eggetarian, or non-vegetarian), daily schedule, cooking setup, and specific goal. Adjustments are made over time based on how the routine feels for you.',
  },
  {
    id: 'extreme-diets',
    question: 'Will I have to stop eating my favourite home-cooked foods?',
    answer:
      'No. Sustainable nutrition works with everyday Indian foods—dal, sabzi, roti, rice, millets, curd, paneer, sprouts, fruit, and the occasional meal out. The aim is better balance and structure rather than cutting out entire food groups unnecessarily.',
  },
];

export const GOAL_OPTIONS = [
  'Fat Loss',
  'Muscle Gain',
  'Healthy Lifestyle & Everyday Eating',
  'Personalised Nutrition Coaching',
  'Customised Diet Plan',
] as const;
