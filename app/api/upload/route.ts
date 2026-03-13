import { NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { getAnonymousId } from '@/lib/utils/anonymousId';

export async function POST(req: Request) {
  try {
    // 1. Kontrola, zda uživatel existuje
    const userId = await getAnonymousId();
    
    // 2. Načtení audia z formuláře
    const formData = await req.formData();
    const file = formData.get('audio') as File;
    
    if (!file) {
      return NextResponse.json({ 
        error: 'No audio file' 
      }, { status: 400 });
    }
    
    // 3. Kontrola velikosti (max ~5 sekund = ~100KB)
    if (file.size > 200 * 1024) {
      return NextResponse.json({ 
        error: 'Audio is too long' 
      }, { status: 400 });
    }
    
    // 4. Kontrola typu
    if (!file.type.startsWith('audio/')) {
      return NextResponse.json({ 
        error: 'File must be audio' 
      }, { status: 400 });
    }
    
    // 5. Uložení do Vercel Blob
    const filename = `audio/${userId}/${Date.now()}-${crypto.randomUUID()}.webm`;
    
    const blob = await put(filename, file, {
      access: 'public',
      contentType: file.type,
      addRandomSuffix: false
    });
    
    // 6. Vrácení URL nahraného souboru
    return NextResponse.json({ 
      success: true,
      url: blob.url,
      message: 'Audio uploaded' 
    });
    
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ 
      error: 'Failed to upload audio' 
    }, { status: 500 });
  }
}