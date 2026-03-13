import { NextResponse } from 'next/server';
import { put, list, del } from '@vercel/blob';

interface Message {
  id: string;
  text?: string;
  audioUrl?: string;
  createdAt: string;
  sourceUserId: string;
}

interface QueueItem {
  id: string;
  messageId: string;
  text?: string;
  type: 'human' | 'seed';
  assignedToUserId?: string;
  assignedAt?: string;
}

const SEED_MESSAGES = [
  'Someone thought of you today.',
  'This day belongs to you.',
  'You are in someone\'s thoughts.',
  'Pass it on.',
  'Today is your day.',
  'Somewhere, someone needs you.',
  'Smile without knowing why.',
  'You are not alone.'
];

export async function GET() {
  console.log('🔄 Starting daily distribution...');
  
  try {
    const BLOB_PREFIX = 'warmline-duo';
    const today = new Date().toISOString().split('T')[0];
    
    // 1. Delete old queue
    try {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      
      const { blobs } = await list({ prefix: `${BLOB_PREFIX}/queue/${yesterdayStr}` });
      for (const blob of blobs) {
        await del(blob.url);
      }
      console.log(`✅ Deleted queue from ${yesterdayStr}`);
    } catch (error) {
      console.log('No old queue to delete');
    }
    
    // 2. Load messages from last 24h
    const { blobs } = await list({ prefix: `${BLOB_PREFIX}/messages/` });
    console.log(`📊 Total messages found: ${blobs.length}`);
    
    const yesterday = Date.now() - 24 * 60 * 60 * 1000;
    const recentMessages: Message[] = [];
    
    for (const blob of blobs) {
      try {
        const response = await fetch(blob.url);
        const message = await response.json();
        if (new Date(message.createdAt).getTime() > yesterday) {
          recentMessages.push(message);
        }
      } catch (error) {
        console.log(`Error loading ${blob.pathname}`);
      }
    }
    
    console.log(`📨 Messages from last 24h: ${recentMessages.length}`);
    
    // 3. Create new queue
    const queue: QueueItem[] = [];
    
    if (recentMessages.length === 0) {
      console.log('🌱 No human messages, using seed');
      SEED_MESSAGES.forEach((text, index) => {
        queue.push({
          id: `seed-${index}-${Date.now()}`,
          text: text,
          type: 'seed',
          messageId: `seed-${index}`
        });
      });
    } else {
      const multiplier = recentMessages.length < 10 ? 5 : 3;
      console.log(`📈 Multiplier: ${multiplier}`);
      
      recentMessages.forEach(message => {
        for (let i = 0; i < multiplier; i++) {
          queue.push({
            id: `${message.id}-copy-${i}-${Date.now()}`,
            messageId: message.id,
            type: 'human'
          });
        }
      });
    }
    
    // 4. Shuffle queue
    const shuffled = queue.sort(() => 0.5 - Math.random());
    console.log(`📋 Queue created: ${shuffled.length} items`);
    
    // 5. Save queue
    await put(
      `${BLOB_PREFIX}/queue/${today}.json`,
      JSON.stringify(shuffled),
      {
        access: 'public',
        contentType: 'application/json'
      }
    );
    
    console.log(`✅ Queue saved for ${today}`);
    
    return NextResponse.json({ 
      success: true, 
      date: today,
      messages: recentMessages.length,
      queueSize: shuffled.length
    });
    
  } catch (error) {
    console.error('❌ Distribution error:', error);
    return NextResponse.json({ 
      success: false, 
      error: String(error) 
    }, { status: 500 });
  }
}

export const POST = GET;