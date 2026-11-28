import { GoogleGenAI, Type } from '@google/genai';

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | undefined;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured.');
  }
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

export interface LectureSummaryInput {
  sourceUrl: string;
  resolvedTitle?: string;
  resolvedAuthor?: string;
  rawText?: string;
}

export interface LectureSummaryOutput {
  inferredTopic: string;
  platformLabel: string;
  keywords: string[];
  bulletPoints: string[];
}

export async function summarizeLectureWithGemini(
  input: LectureSummaryInput
): Promise<LectureSummaryOutput> {
  const ai = getGeminiClient();

  const prompt = [
    '다음 온라인 강의 링크와 정보를 바탕으로 학생이 시험 대비로 복습할 수 있도록 핵심 내용을 요약해 주세요.',
    '반드시 지정된 JSON 스키마에 맞춰 응답하고 이모지는 절대 사용하지 마세요.',
    '주의: 확인되지 않은 다른 단원이나 다른 강사/채널 이름을 절대 지어내지 마세요.',
    'keywords는 핵심 키워드 3~5개, bulletPoints는 "[개념 정의] ...", "[핵심 공식·원리] ...", "[출제 포인트] ..." 형식의 3~4개 항목으로 작성해 주세요.',
    `강의 URL: ${input.sourceUrl}`,
    input.resolvedTitle ? `실제 확인된 강의 제목: ${input.resolvedTitle}` : '',
    input.resolvedAuthor ? `채널/강사명: ${input.resolvedAuthor}` : '',
    input.rawText ? `강의 메모/스크립트: ${input.rawText}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          inferredTopic: {
            type: Type.STRING,
            description: '강의의 핵심 학습 주제 제목',
          },
          platformLabel: {
            type: Type.STRING,
            description: '강의 출처 (예: 유튜브 강의, EBSi, 온라인 학습 자료)',
          },
          keywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '핵심 학습 키워드 3~5개',
          },
          bulletPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '개념 정의, 핵심 공식·원리, 출제 포인트 요약 항목 3~4개',
          },
        },
        required: ['inferredTopic', 'platformLabel', 'keywords', 'bulletPoints'],
      },
    },
  });

  const jsonText = (response.text ?? '').trim();
  if (!jsonText) {
    throw new Error('Empty response received from Gemini API.');
  }

  const parsed = JSON.parse(jsonText) as Partial<LectureSummaryOutput>;
  if (!parsed || typeof parsed.inferredTopic !== 'string' || !Array.isArray(parsed.bulletPoints)) {
    throw new Error('Invalid JSON structure received from Gemini API.');
  }

  return {
    inferredTopic: parsed.inferredTopic,
    platformLabel:
      typeof parsed.platformLabel === 'string' && parsed.platformLabel.trim()
        ? parsed.platformLabel.trim()
        : '온라인 학습 자료',
    keywords: Array.isArray(parsed.keywords)
      ? parsed.keywords.map((k) => String(k).trim()).filter(Boolean).slice(0, 5)
      : [],
    bulletPoints: parsed.bulletPoints
      .map((p) => String(p).trim())
      .filter(Boolean)
      .slice(0, 4),
  };
}
