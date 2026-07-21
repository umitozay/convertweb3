import { NextResponse } from 'next/server';

export const runtime = 'edge';

// CoinGecko API URL for basic prices
const COINGECKO_API_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=ethereum,bitcoin,solana,tether,binancecoin&vs_currencies=usd,eur,gbp,try';

export async function GET() {
  try {
    // Fetch with edge caching (60 seconds revalidate)
    const response = await fetch(COINGECKO_API_URL, {
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch crypto rates: ${response.status}`);
    }

    const data = await response.json();
    
    return NextResponse.json(data, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error) {
    console.error('Error fetching rates:', error);
    return NextResponse.json(
      { error: 'Failed to fetch rates' },
      { status: 500 }
    );
  }
}
