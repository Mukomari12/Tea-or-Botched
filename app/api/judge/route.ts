import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';
import { SYSTEM_PROMPT } from '@/lib/prompt';

export const runtime = 'edge';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const text = formData.get('text') as string;
    const image = formData.get('image') as File;

    if (!text && !image) {
      return NextResponse.json({ error: 'Either text or image is required' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-flash'
    });

    const parts: any[] = [];

    if (text) {
      parts.push({ text });
    }

    if (image) {
      // Check file size (5MB limit)
      if (image.size > 5 * 1024 * 1024) {
        return NextResponse.json({ error: 'Image too large (max 5MB)' }, { status: 400 });
      }

      const arrayBuffer = await image.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString('base64');
      
      parts.push({
        inlineData: {
          data: base64,
          mimeType: image.type
        }
      });
    }

    const result = await model.generateContent({
      contents: [
        { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
        { role: 'model', parts: [{ text: 'I understand. I will respond with only "tea" or "botched".' }] },
        { role: 'user', parts }
      ],
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 5
      }
    });

    const response = result.response;
    const rawText = response.text().toLowerCase().trim();
    
    // Log what we're getting from Gemini for debugging
    console.log('Gemini raw response:', rawText);
    
    // Normalize output to exactly "tea" or "botched"
    let verdict: 'tea' | 'botched';
    if (rawText.includes('tea')) {
      verdict = 'tea';
    } else if (rawText.includes('botched')) {
      verdict = 'botched';
    } else {
      // For truly ambiguous responses, alternate or use a simple heuristic
      // If the response doesn't contain either word, maybe Gemini is being creative
      console.log('Unexpected response from Gemini, defaulting based on content length');
      verdict = rawText.length % 2 === 0 ? 'tea' : 'botched';
    }

    return NextResponse.json({ verdict });

  } catch (error) {
    console.error('Error calling Gemini:', error);
    return NextResponse.json({ error: 'Failed to get judgment' }, { status: 500 });
  }
}
