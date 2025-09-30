import { NextResponse } from 'next/server';
import { getRandomQuote } from '@/lib/quotes';

export const revalidate = 60;

export async function GET() {
  const quote = getRandomQuote();
  return NextResponse.json({
    id: quote.id,
    fi: quote.finnishText,
    en: quote.englishText,
    topics: quote.topics,
    vibe: quote.vibe,
    includesName: quote.includesName,
    source: quote.source,
  });
}
