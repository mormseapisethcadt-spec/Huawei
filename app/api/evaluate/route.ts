import { NextRequest, NextResponse } from 'next/server';

// Until a sandboxed execution service is connected, never report fabricated test results.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body || typeof body.code !== 'string' || !body.code.trim()) {
      return NextResponse.json({ error: 'Please enter source code to evaluate.' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Verified code execution is not configured yet. Your code has not been run or graded.' }, { status: 503 });
  } catch {
    return NextResponse.json({ error: 'Invalid evaluation request.' }, { status: 400 });
  }
}
