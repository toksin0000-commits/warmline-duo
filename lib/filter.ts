// Blacklist pro základní filtraci (bez externích API)
const BLACKLIST = [
  // Angličtina
  'hate', 'fuck', 'shit', 'asshole', 'bastard', 'bitch', 'cunt',
  'dick', 'piss', 'slut', 'whore', 'nigger', 'faggot',
  
  // Čeština
  'debil', 'kretén', 'mrdat', 'píča', 'kokot', 'čurák', 'hajzl',
  'posrat', 'zmrd', 'zasrat', 'piča', 'kurva', 'do piče', 'do píči',
  'jebat', 'zjebat', 'vypatlat', 'zasraný', 'posraný', 'zmrdat',
  'vyjebat', 'najebat', 'dopiče', 'doprdele', 'prdel', 'prdelat',
  
  // Základní ochrana
  'http', 'https', 'www.', '.cz', '.com', '.sk', 'discord',
  'instagram', 'facebook', 'twitter', 'tiktok', 'telegram'
];

/**
 * Kontrola, zda je zpráva čistá (bez hate speech a spamu)
 * @returns true = zpráva je v pořádku, false = zpráva obsahuje závadný obsah
 */
export function isMessageClean(text: string): boolean {
  if (!text || text.trim() === '') return false;
  
  const lower = text.toLowerCase().trim();
  
  // Kontrola délky (prevence spamu)
  if (lower.length > 200) return false;
  
  // Kontrola blacklistu
  for (const word of BLACKLIST) {
    if (lower.includes(word)) {
      return false; // našlo toxické slovo → zpráva není čistá
    }
  }
  
  // Kontrola na opakující se znaky (prevence spamu)
  const repeatedPattern = /(.)\1{10,}/;
  if (repeatedPattern.test(lower)) return false;
  
  return true; // zpráva je čistá
}

/**
 * Vyčištění zprávy (odstranění nadbytečných mezer atd.)
 */
export function sanitizeMessage(text: string): string {
  return text
    .trim()
    .replace(/\s+/g, ' ') // nahradí vícenásobné mezery jednou
    .slice(0, 200); // omezí délku
}

// Pro kontrolu, jestli je blacklist načtený (volitelné)
export function getBlacklistCount(): number {
  return BLACKLIST.length;
}