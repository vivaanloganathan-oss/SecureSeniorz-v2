import {inspect} from './signals'
export interface AnalysisResult {
  riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  summary: string;
  indicators: string[];
  recommendations: string[];
}

export async function analyze(requestBody: {text?: string; image?: string; audio?: string; audioName?: string}): Promise<AnalysisResult> {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/ai-scam-detector`,
        {
          method: 'POST',
          signal: AbortSignal.timeout(45000),
          headers: {
            'Content-Type': 'application/json',
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
          },
          body: JSON.stringify(requestBody)
        }
      );

      const data = await response.json();

      if (!response.ok || !['HIGH','MEDIUM','LOW'].includes(data.riskLevel) ||
          typeof data.summary!=='string' || ![data.indicators,data.recommendations].every(items=>Array.isArray(items)&&items.every(v=>typeof v==='string'))) {
        throw new Error('Unable to check this content')
      }
      if(requestBody.text){
        const local=inspect(requestBody.text).warnings
        data.indicators=[...local.map(w=>'On-device check • '+w),...data.indicators]
        if(local.length && data.riskLevel==='LOW'){
          data.summary='Local checks found warning signs despite a low AI rating. Verify independently. '+data.summary
          data.riskLevel='MEDIUM'
        }
      }
      return data
}
