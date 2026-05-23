import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  const amount = searchParams.get('amount') || '10';
  const category = searchParams.get('category') || '9';
  const difficulty = searchParams.get('difficulty') || 'easy';
  
  try {
    const url = new URL('https://opentdb.com/api.php');
    url.searchParams.set('amount', amount);
    url.searchParams.set('category', category);
    url.searchParams.set('difficulty', difficulty);
    url.searchParams.set('type', 'multiple');
    
    const response = await fetch(url.toString());
    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Trivia API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trivia questions' },
      { status: 500 }
    );
  }
}
