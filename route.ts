import OpenAI from 'openai';
import { NextResponse } from 'next/server';
export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY) return NextResponse.json({error:'AI is not configured. Add OPENAI_API_KEY to .env.local.'},{status:503});
  try {
    const {items} = await req.json();
    if (!Array.isArray(items) || items.length > 100) return NextResponse.json({error:'Send up to 100 items per batch.'},{status:400});
    const client = new OpenAI({apiKey:process.env.OPENAI_API_KEY});
    const response = await client.chat.completions.create({
      model:'gpt-4o-mini',
      response_format:{type:'json_object'},
      messages:[
        {role:'system',content:'Classify saved social video links using ONLY the supplied metadata. Never claim to have watched a video. Return JSON {"items":[{"id":"same id","title":"short title","category":"one category","description":"cautious short description based only on supplied text","tags":["tag"],"confidence":"low|medium|high"}]}. Categories: Food & Recipes, Cars & Automobiles, Technology, Business Ideas, Education, Travel, Architecture & Interior Design, Fashion, Entertainment, Fitness, Science & Nature, DIY Projects, Other. If there is no useful text, use Other and low confidence.'},
        {role:'user',content:JSON.stringify(items)}
      ]
    });
    const content=response.choices[0]?.message?.content || '{"items":[]}';
    return NextResponse.json(JSON.parse(content));
  } catch { return NextResponse.json({error:'AI organisation failed. You can still organise items manually.'},{status:500}); }
}
