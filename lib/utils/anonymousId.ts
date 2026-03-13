import { cookies } from 'next/headers';

// Název cookie pro anonymní ID
const COOKIE_NAME = 'warmline_duo_id';

/**
 * Získá nebo vytvoří anonymní ID uživatele
 * Ukládá se do cookies na 1 rok
 */
export async function getAnonymousId(): Promise<string> {
  const cookieStore = await cookies();
  let userId = cookieStore.get(COOKIE_NAME)?.value;
  
  if (!userId) {
    userId = crypto.randomUUID();
    
    // Nastavení cookie (platí 1 rok)
    cookieStore.set(COOKIE_NAME, userId, {
      maxAge: 365 * 24 * 60 * 60, // 1 rok v sekundách
      httpOnly: true,
      sameSite: 'strict',
      path: '/',
      secure: process.env.NODE_ENV === 'production'
    });
  }
  
  return userId;
}

/**
 * Zkontroluje, zda už dnes uživatel poslal zprávu
 */
export async function hasSentToday(): Promise<boolean> {
  const cookieStore = await cookies();
  const today = new Date().toDateString();
  return cookieStore.get('duo_sent_today')?.value === today;
}

/**
 * Označí, že uživatel dnes poslal zprávu
 */
export async function markSentToday(): Promise<void> {
  const cookieStore = await cookies();
  const today = new Date().toDateString();
  cookieStore.set('duo_sent_today', today, {
    maxAge: 86400, // 24 hodin
    httpOnly: true,
    sameSite: 'strict',
    path: '/'
  });
}

/**
 * Zkontroluje, zda už dnes uživatel dostal zprávu
 */
export async function hasReceivedToday(): Promise<boolean> {
  const cookieStore = await cookies();
  const today = new Date().toDateString();
  return cookieStore.get('duo_received_today')?.value === today;
}

/**
 * Označí, že uživatel dnes dostal zprávu
 */
export async function markReceivedToday(): Promise<void> {
  const cookieStore = await cookies();
  const today = new Date().toDateString();
  cookieStore.set('duo_received_today', today, {
    maxAge: 86400, // 24 hodin
    httpOnly: true,
    sameSite: 'strict',
    path: '/'
  });
}