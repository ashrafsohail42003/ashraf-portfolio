import { expertise } from './expertise';

/** Skills & stack reuses the expertise lists (4.7 / 4.12). */
export const skillGroups = expertise;

export const uniqueSkillCount: number = new Set(
  expertise.flatMap((group) => group.items.map((item) => item.toLowerCase())),
).size;
