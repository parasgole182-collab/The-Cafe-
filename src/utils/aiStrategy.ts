import { GoogleGenAI } from '@google/genai';

export interface StrategyResponse {
  strategy: string;
  recommendedServices: string[];
  roadmap: { phase: string; desc: string }[];
  estimatedTimeline: string;
  keyFeatures?: string[];
  founderNote: string;
}

export async function generateProjectStrategy(userIdea: string, selectedServices: string[] = []): Promise<StrategyResponse> {
  // Try calling backend API route first
  try {
    const res = await fetch('/api/ai-strategy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userIdea, selectedServices })
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.strategy) {
        return data;
      }
    }
  } catch (err) {
    // API call ignored if running in vite standalone client dev mode
  }

  // Client-side fallback / Gemini direct call if env variable is exposed or smart fallback generator
  const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : '');
  
  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are the AI Strategy Advisor for "aarambh.tech", a premium digital technology & creative solutions studio founded by Paras Dudhapachare.
User's Idea: "${userIdea}"
Selected Interest Areas: ${JSON.stringify(selectedServices)}

Provide a concise, highly professional 3-point execution blueprint for aarambh.tech.
Return raw valid JSON with keys:
"strategy": 2-sentence breakdown of how aarambh.tech turns this idea into digital reality.
"recommendedServices": string array of 3 primary aarambh.tech services (e.g. Websites, AI Agents, UGC Ads, Motion Graphics).
"roadmap": array of 3 objects { "phase": string, "desc": string }.
"estimatedTimeline": string (e.g. "2 to 3 Weeks").
"keyFeatures": array of 3 bullet features.
"founderNote": 1 sentence encouraging note from Paras Dudhapachare.`;

      const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });

      if (result.text) {
        const parsed = JSON.parse(result.text);
        return parsed;
      }
    } catch (e) {
      console.warn('Client Gemini call error, using smart studio response generator:', e);
    }
  }

  // Smart Studio Strategy Engine Fallback
  return {
    strategy: `aarambh.tech can turn your concept ("${userIdea}") into a scalable digital reality by combining custom web engineering, AI workflow integration, and high-converting visual media.`,
    recommendedServices: selectedServices.length > 0 ? selectedServices : ['Websites & Landing Pages', 'AI Agents & Automation', 'UGC Ads & Motion'],
    roadmap: [
      {
        phase: 'Phase 01: Concept & Architecture',
        desc: 'Map out the core conversion funnel, user experience flow, and system requirements.'
      },
      {
        phase: 'Phase 02: High-Performance Build & AI',
        desc: 'Develop custom responsive web frontends and integrate automated AI agents for customer interaction.'
      },
      {
        phase: 'Phase 03: Motion Assets & Scale',
        desc: 'Produce scroll-stopping motion graphics and UGC ad concepts to drive traffic and user growth.'
      }
    ],
    estimatedTimeline: '2 to 3 Weeks',
    keyFeatures: [
      'Custom dark-luxury glassmorphic web UI',
      'Gemini-powered automated customer intake bot',
      'High-CTR motion graphic & thumbnail package'
    ],
    founderNote: 'Paras Dudhapachare & aarambh.tech will personally oversee design, technical execution, and launch strategy.'
  };
}
