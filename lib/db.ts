import { put, list, del } from '@vercel/blob';

export type Message = {
  id: string;
  text?: string;
  audioUrl?: string;
  createdAt: string;
  sourceUserId: string;
};

export type QueueItem = {
  id: string;
  messageId: string;
  assignedToUserId?: string;
  assignedAt?: string;
};

const BLOB_PREFIX = 'warmline-duo';

export async function saveMessage(message: Message): Promise<void> {
  const fileName = `${BLOB_PREFIX}/messages/${message.id}.json`;
  await put(fileName, JSON.stringify(message), {
    access: 'public',
    contentType: 'application/json'
  });
}

export async function getMessage(id: string): Promise<Message | null> {
  try {
    const { blobs } = await list({ prefix: `${BLOB_PREFIX}/messages/${id}` });
    if (blobs.length === 0) return null;
    
    const response = await fetch(blobs[0].url);
    return await response.json();
  } catch {
    return null;
  }
}

export async function listMessages(): Promise<Message[]> {
  const { blobs } = await list({ prefix: `${BLOB_PREFIX}/messages/` });
  
  const messages = await Promise.all(
    blobs.map(async (blob) => {
      const response = await fetch(blob.url);
      return response.json();
    })
  );
  
  return messages;
}

export async function saveQueue(queue: QueueItem[]): Promise<void> {
  const fileName = `${BLOB_PREFIX}/queue/${new Date().toISOString().split('T')[0]}.json`;
  await put(fileName, JSON.stringify(queue), {
    access: 'public',
    contentType: 'application/json'
  });
}

export async function getQueue(): Promise<QueueItem[]> {
  try {
    const today = new Date().toISOString().split('T')[0];
    const { blobs } = await list({ prefix: `${BLOB_PREFIX}/queue/${today}` });
    
    if (blobs.length === 0) return [];
    
    const response = await fetch(blobs[0].url);
    return await response.json();
  } catch {
    return [];
  }
}

export async function markAsAssigned(itemId: string, userId: string): Promise<void> {
  const queue = await getQueue();
  const updatedQueue = queue.map(item => 
    item.id === itemId 
      ? { ...item, assignedToUserId: userId, assignedAt: new Date().toISOString() }
      : item
  );
  await saveQueue(updatedQueue);
}