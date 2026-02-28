import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');
  const lang = searchParams.get('lang');
  const text = searchParams.get('text');

  if (!url) {
    return NextResponse.json({ error: 'URL is required' }, { status: 400 });
  }

  const apiKey = process.env.SUPADATA_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API Key not configured' }, { status: 500 });
  }

  try {
    const response = await axios.get('https://api.supadata.ai/v1/transcript', {
      headers: {
        'x-api-key': apiKey,
      },
      params: {
        url,
        ...(lang && { lang }),
        ...(text === 'true' && { text: true }),
      },
    });

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('Error fetching transcript:', error.response?.data || error.message);
    return NextResponse.json(
      { error: error.response?.data?.message || 'Failed to fetch transcript' },
      { status: error.response?.status || 500 }
    );
  }
}
