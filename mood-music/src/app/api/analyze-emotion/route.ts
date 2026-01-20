import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text input is required' },
        { status: 400 }
      );
    }

    // Use OpenAI to analyze emotion and generate music parameters
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an emotion analysis expert that converts text into musical parameters. 
Analyze the emotional content and respond with a JSON object containing:
- emotion: primary emotion (happy, sad, anxious, calm, energetic, melancholic, angry, peaceful)
- intensity: 0-100 (how strong the emotion is)
- tempo: 60-180 (BPM - slow for calm/sad, fast for happy/energetic)
- key: major or minor
- complexity: 1-5 (musical complexity)
- brightness: 0-100 (tonal brightness)
- description: brief description of the mood

Only respond with valid JSON, no other text.`,
        },
        {
          role: 'user',
          content: text,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const result = JSON.parse(completion.choices[0].message.content || '{}');

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error analyzing emotion:', error);
    return NextResponse.json(
      { error: 'Failed to analyze emotion' },
      { status: 500 }
    );
  }
}
