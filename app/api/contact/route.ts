import { NextResponse } from 'next/server';
import { saveMessage } from '@/lib/db/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    if (!email.includes('@')) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    // Save message to Neon DB or log mock
    const success = await saveMessage(name, email, message);
    if (!success) {
      return NextResponse.json(
        { error: 'Failed to save message.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Your message has been received!' });
  } catch (error: any) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your message.' },
      { status: 500 }
    );
  }
}
