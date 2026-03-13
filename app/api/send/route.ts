import { NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { isMessageClean, sanitizeMessage } from '@/lib/filter';
import { getAnonymousId, hasSentToday, markSentToday } from '@/lib/utils/anonymousId';

interface Message {
  id: string;
  text?: string;
  audioUrl?: string;
  createdAt: string;
  sourceUserId: string;
}

export async function POST(req: Request) {
  try {
    const userId = await getAnonymousId();
    
    const sentToday = await hasSentToday();
    if (sentToday) {
      return NextResponse.json({ 
        success: true,
        message: 'You already sent your message today. Try again tomorrow.'
      });
    }
    
    const { text, audioUrl } = await req.json();
    
    if (!text && !audioUrl) {
      return NextResponse.json({ 
        success: false,
        error: 'Message must contain text or voice' 
      }, { status: 400 });
    }
    
    if (text) {
      const cleanText = sanitizeMessage(text);
      
      if (!isMessageClean(cleanText)) {
        await markSentToday();
        return NextResponse.json({ 
          success: true,
          message: 'Message sent' 
        });
      }
      
      const message: Message = {
        id: crypto.randomUUID(),
        text: cleanText,
        createdAt: new Date().toISOString(),
        sourceUserId: userId
      };
      
      await put(
        `warmline-duo/messages/${message.id}.json`,
        JSON.stringify(message),
        {
          access: 'public',
          contentType: 'application/json'
        }
      );
    }
    
    if (audioUrl && !text) {
      await markSentToday();
      return NextResponse.json({ 
        success: true,
        message: 'Voice messages not supported yet' 
      });
    }
    
    await markSentToday();
    
    return NextResponse.json({ 
      success: true,
      message: 'Message sent' 
    });
    
  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json({ 
      success: false,
      error: 'Something went wrong' 
    }, { status: 500 });
  }
}