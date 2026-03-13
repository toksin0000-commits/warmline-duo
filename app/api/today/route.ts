import { NextResponse } from 'next/server';
import { getQueue, getMessage, markAsAssigned } from '@/lib/db';
import { SEED_MESSAGES } from '@/lib/seed';
import { 
  getAnonymousId, 
  hasReceivedToday, 
  markReceivedToday 
} from '@/lib/utils/anonymousId';

export async function GET() {
  // 1. Získání anonymního ID uživatele
  const userId = await getAnonymousId();
  
  // 2. Kontrola, zda už dnes nedostal
  const receivedToday = await hasReceivedToday();
  if (receivedToday) {
    return NextResponse.json({ 
      received: true,
      message: 'You already received your message today. Come back tomorrow.' 
    });
  }
  
  // 3. Načtení fronty
  const queue = await getQueue();
  
  // 4. Hledání nepřiřazené zprávy
  const availableItem = queue.find(item => !item.assignedToUserId);
  
  // 5. Pokud není žádná zpráva, použijeme seed
  if (!availableItem) {
    const randomSeed = SEED_MESSAGES[Math.floor(Math.random() * SEED_MESSAGES.length)];
    await markReceivedToday();
    
    return NextResponse.json({
      type: 'seed',
      message: randomSeed,
      from: 'unknown'
    });
  }
  
  // 6. Načtení skutečné zprávy
  const message = await getMessage(availableItem.messageId);
  if (!message) {
    const randomSeed = SEED_MESSAGES[Math.floor(Math.random() * SEED_MESSAGES.length)];
    await markReceivedToday();
    
    return NextResponse.json({
      type: 'seed',
      message: randomSeed,
      from: 'unknown'
    });
  }
  
  // 7. Přiřazení uživateli
  await markAsAssigned(availableItem.id, userId);
  await markReceivedToday();
  
  // 8. Vrácení zprávy
  return NextResponse.json({
    type: 'human',
    message: message.text,
    audio: message.audioUrl,
    from: 'unknown'
  });
}