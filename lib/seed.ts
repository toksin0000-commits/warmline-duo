// Základní zprávy pro nové uživatele a když dojde fronta
export const SEED_MESSAGES = [
  'Someone thought of you today.',
  'This day belongs to you.',
  'You are in someone\'s thoughts.',
  'Pass it on.',
  'Today is your day.',
  'Somewhere, someone needs you.',
  'Smile without knowing why.',
  'You are not alone.',
  'Someone you met remembers you.',
  'Today will be a good day.',
  'You are capable of more than you think.',
  'Someone is cheering for you.',
  'This is your moment.',
  'Hold on, something beautiful is coming.',
  'You are not in this alone.',
  'Someone is thinking of you and someone else today.',
  'Your words will meet two people today.',
  'A small touch for you, a small touch for another.',
  'Today you are part of a chain.',
  'A gentle reminder that you exist.'
] as const;

// Typ pro seed zprávy
export type SeedMessage = typeof SEED_MESSAGES[number];

// Funkce pro získání náhodné seed zprávy
export function getRandomSeedMessage(): string {
  const randomIndex = Math.floor(Math.random() * SEED_MESSAGES.length);
  return SEED_MESSAGES[randomIndex];
}