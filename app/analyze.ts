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
          !Array.isArray(data.indicators) || !Array.isArray(data.recommendations)) {
        throw new Error('Unable to check this content')
      }
      return data
}
