/** All page copy lives here. To switch to store links later, change CTA only. */
export const CTA = {
  label: 'Get early access',
  href: `mailto:hello@calera.app?subject=${encodeURIComponent('Calera early access')}`,
};

export const NAV_LINKS = [
  { label: 'How it works', href: '#how' },
  { label: 'Features', href: '#features' },
  { label: 'Premium', href: '#premium' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO = {
  title: 'Snap it.',
  titleAccent: 'Know it.',
  text: 'Take a photo of your meal. Calera estimates the calories, protein, carbs and fat.',
  /** Shown as "Coming to [App Store logo] and [Google Play logo]". */
  note: ['Coming to', 'and'],
  phoneAlt: 'Calera scan result for a shrimp poke bowl: 680 kcal, 52g protein, 46g carbs and 28g fat.',
  labels: [
    { id: 'calories', text: '680 kcal', arrow: 'across' },
    { id: 'protein', text: 'Protein 52g', arrow: 'across' },
    { id: 'carbs', text: 'Carbs 46g', arrow: 'up' },
    { id: 'fat', text: 'Fat 28g', arrow: 'up' },
  ],
} as const;

export const HOW = {
  title: 'Three steps.',
  titleAccent: "That's it.",
  steps: [
    {
      id: 'scanner',
      title: 'Snap',
      text: 'Point your camera at your plate and take a photo.',
      alt: 'Calera scanner framing a shrimp poke bowl.',
    },
    {
      id: 'analyzing',
      title: 'Analyze',
      text: 'Calera identifies the food and estimates each portion.',
      alt: 'Calera analyzing the meal and estimating portion size.',
    },
    {
      id: 'scan-result',
      title: 'Know',
      text: 'See calories and macros, then save the meal to your day.',
      alt: HERO.phoneAlt,
    },
  ],
} as const;

export const FEATURES = {
  title: 'Your day,',
  titleAccent: 'at a glance.',
  tiles: [
    {
      id: 'home-free',
      title: 'Today',
      text: 'Calories and macros against your daily target.',
      badge: null,
      alt: 'Calera home screen: 1,240 of 2,100 kcal, with protein, carbs and fat progress.',
    },
    {
      id: 'insights-week',
      title: 'Insights',
      text: 'See your weekly and monthly patterns.',
      badge: 'Premium',
      alt: 'Calera weekly insights: a bar chart of daily calories averaging 2,180 kcal.',
    },
    {
      id: 'assistant',
      title: 'Assistant',
      text: 'Ask about your nutrition out loud.',
      badge: null,
      alt: 'Calera Assistant with a microphone button and the words "Tap orb to talk to Calera".',
    },
  ],
} as const;

/** `true` renders a checkmark ("Included"), `false` a dash ("Not included"). */
export const PREMIUM: {
  title: string;
  titleAccent: string;
  rows: { label: string; free: string | boolean; premium: string | boolean }[];
} = {
  title: 'Start free.',
  titleAccent: 'Go further.',
  rows: [
    { label: 'Photo scans', free: '2 successful scans a day', premium: 'Unlimited' },
    { label: 'Assistant', free: 'A few messages a day', premium: 'More messages every day' },
    { label: 'Daily calories, macros and history', free: true, premium: true },
    { label: 'Weekly and monthly insights', free: false, premium: true },
  ],
};

export const FAQ = {
  title: 'Frequently asked',
  titleAccent: 'questions.',
  items: [
    {
      question: 'What is Calera?',
      answer: 'A nutrition tracker that turns a photo of your meal into calories and macros.',
    },
    {
      question: 'How accurate is it?',
      answer:
        'Results are estimates based on your photo and a food catalog. You can edit a meal if something looks off.',
    },
    {
      question: 'What do I get for free?',
      answer:
        "Two successful photo scans a day, plus daily calorie and macro tracking. Failed scans don't count.",
    },
    {
      question: 'What does Premium add?',
      answer: 'Unlimited photo scans, weekly and monthly insights, and more Assistant messages.',
    },
    {
      question: 'When can I get it?',
      answer: 'Calera is coming to iPhone and Android. Email us for early access.',
    },
  ],
};

export const FOOTER = {
  title: 'Know your',
  titleAccent: 'next meal.',
  email: 'hello@calera.app',
  copyright: '© 2026 Calera',
  disclaimer: 'Calera gives nutrition estimates, not medical advice.',
};
