import analyzingSmall from './assets/screens/analyzing-428.webp';
import analyzingLarge from './assets/screens/analyzing-856.webp';
import assistantSmall from './assets/screens/assistant-428.webp';
import assistantLarge from './assets/screens/assistant-856.webp';
import homeFreeSmall from './assets/screens/home-free-428.webp';
import homeFreeLarge from './assets/screens/home-free-856.webp';
import insightsWeekSmall from './assets/screens/insights-week-428.webp';
import insightsWeekLarge from './assets/screens/insights-week-856.webp';
import scanResultSmall from './assets/screens/scan-result-428.webp';
import scanResultLarge from './assets/screens/scan-result-856.webp';
import scannerSmall from './assets/screens/scanner-428.webp';
import scannerLarge from './assets/screens/scanner-856.webp';

/** Figma screen exports, 428px and 856px wide. */
export const SCREENS = {
  analyzing: { small: analyzingSmall, large: analyzingLarge },
  assistant: { small: assistantSmall, large: assistantLarge },
  'home-free': { small: homeFreeSmall, large: homeFreeLarge },
  'insights-week': { small: insightsWeekSmall, large: insightsWeekLarge },
  'scan-result': { small: scanResultSmall, large: scanResultLarge },
  scanner: { small: scannerSmall, large: scannerLarge },
};

export type ScreenId = keyof typeof SCREENS;
