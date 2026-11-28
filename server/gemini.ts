import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | undefined;

const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';

export function stripEmojis(text: string): string {
  return text
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY가 서버 환경 변수에 설정되어 있지 않습니다.');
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

export interface LectureFormulaItem {
  label: string;
  expression: string;
  note: string;
}

export interface LectureStepItem {
  badge: string;
  title: string;
  detail: string;
}

export interface LectureVisualPack {
  subtitle: string;
  formulas: LectureFormulaItem[];
  steps: LectureStepItem[];
}

export interface LectureSummaryOutput {
  inferredTopic: string;
  platformLabel: string;
  keywords: string[];
  bulletPoints: string[];
  visualPack: LectureVisualPack;
}

function isTransientOverloadError(error: unknown): boolean {
  const status = (error as { status?: number })?.status;
  const message = error instanceof Error ? error.message : String(error ?? '');
  return (
    status === 503 ||
    status === 500 ||
    status === 429 ||
    /UNAVAILABLE|high demand|overloaded|DEADLINE_EXCEEDED|timeout|fetch failed/i.test(message)
  );
}

async function generateWithTimeout<T>(fn: () => Promise<T>, timeoutMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      const err = new Error('AI 응답 시간이 초과되었습니다.');
      (err as { status?: number }).status = 504;
      reject(err);
    }, timeoutMs);
  });
  try {
    return await Promise.race([fn(), timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function summarizeLectureWithGemini(
  input: LectureSummaryInput
): Promise<LectureSummaryOutput> {
  const ai = getGeminiClient();

  const cleanResolvedTitle = input.resolvedTitle ? stripEmojis(input.resolvedTitle) : '';
  const cleanResolvedAuthor = input.resolvedAuthor ? stripEmojis(input.resolvedAuthor) : '';
  const cleanRawText = input.rawText ? stripEmojis(input.rawText) : '';

  const prompt = [
    '다음 온라인 강의 정보와 학습 자료를 분석하여 초·중·고 학생이 시험 대비로 복습할 수 있는 정확한 개념 요약과 핵심 공식·단계별 풀이 흐름을 작성해 주세요.',
    '',
    '[필수 작성 규칙]',
    '1. 모든 텍스트에 이모지, 특수 그림 문자, 해시태그(#)를 절대 넣지 마세요.',
    '2. inferredTopic: 유튜브 낚시성 수식어("찐하게", "시작해 보자", "완벽 정리", "필수 시청" 등)와 해시태그를 제거하고, 실제 교과 단원·개념 중심의 깔끔한 학습 제목으로 작성하세요. (예: "고1 수학: 항등식의 성질과 미정계수법")',
    '3. platformLabel: 간결한 출처 라벨만 작성하세요. (예: "유튜브 강의 · EBSi", "EBS 교육방송", "온라인 학습 자료"). 괄호가 끊기거나 해시태그가 들어가지 않게 하세요.',
    '4. keywords: 반드시 실제 교과 개념·용어만 3~5개 추출하세요. ("수학", "과학", "찐하게", "시작해", "보자", "완벽", "정리", "강의" 같은 일반어·수식어는 절대 넣지 마세요.)',
    '5. bulletPoints: "[개념 정의] ...", "[핵심 공식·원리] ...", "[출제 포인트] ..." 형식으로 교과 개념에 정확히 맞는 3~4개 항목을 작성하세요.',
    '6. visualPack.formulas: 해당 주제의 실제 수학 공식, 성질, 과학 법칙, 판별 조건을 2~4개 작성하세요. "[A] + [B] -> [C]" 같은 추상적 템플릿을 절대 만들지 말고, 실제 수식·원리(예: "ax² + bx + c = 0 (항등식) ⇔ a = 0, b = 0, c = 0", "계수비교법: 양변의 동류항 계수 비교")를 넣으세요.',
    '7. visualPack.steps: 실제 문제를 풀 때 적용하는 3단계 풀이 절차("1단계", "2단계", "3단계")를 구체적으로 작성하세요.',
    '8. 확인되지 않은 다른 단원이나 없는 강사/채널 이름은 지어내지 마세요.',
    '',
    input.sourceUrl ? `강의 URL: ${input.sourceUrl}` : '',
    cleanResolvedTitle ? `실제 확인된 강의 제목: ${cleanResolvedTitle}` : '',
    cleanResolvedAuthor ? `채널/강사명: ${cleanResolvedAuthor}` : '',
    cleanRawText ? `강의 메모/스크립트: ${cleanRawText}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const requestConfig = {
    systemInstruction:
      '당신은 대한민국 초·중·고 수학·과학 교육과정 전문 교사입니다. 학생이 바로 복습하고 시험에 적용할 수 있도록 정확하고 명료한 한국어로만 응답하며, 이모지는 절대 사용하지 않습니다.',
    thinkingConfig: {
      thinkingLevel: ThinkingLevel.LOW,
    },
    responseMimeType: 'application/json',
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        inferredTopic: {
          type: Type.STRING,
          description: '유튜브 수식어와 이모지를 제거한 깔끔한 교과 학습 주제 제목',
        },
        platformLabel: {
          type: Type.STRING,
          description: '간결한 강의 출처 라벨 (예: 유튜브 강의 · EBSi)',
        },
        keywords: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '실제 교과 핵심 개념 용어 3~5개 (일반 수식어 제외)',
        },
        bulletPoints: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '[개념 정의], [핵심 공식·원리], [출제 포인트] 형식의 요약 3~4개',
        },
        visualPack: {
          type: Type.OBJECT,
          description: '핵심 공식 카드와 3단계 적용 흐름',
          properties: {
            subtitle: {
              type: Type.STRING,
              description: '공식 및 도해 카드 상단 부제목 (간결한 개념 요약)',
            },
            formulas: {
              type: Type.ARRAY,
              description: '실제 교과 핵심 공식·성질·법칙 2~4개',
              items: {
                type: Type.OBJECT,
                properties: {
                  label: {
                    type: Type.STRING,
                    description: '공식 또는 원리 이름 (예: 항등식의 성질, 계수비교법)',
                  },
                  expression: {
                    type: Type.STRING,
                    description: '실제 수식, 관계식 또는 핵심 명제',
                  },
                  note: {
                    type: Type.STRING,
                    description: '공식 적용 조건 또는 한 줄 설명',
                  },
                },
                required: ['label', 'expression', 'note'],
              },
            },
            steps: {
              type: Type.ARRAY,
              description: '문제 풀이를 위한 3단계 적용 흐름',
              items: {
                type: Type.OBJECT,
                properties: {
                  badge: {
                    type: Type.STRING,
                    description: '단계 배지 (1단계, 2단계, 3단계)',
                  },
                  title: {
                    type: Type.STRING,
                    description: '단계 핵심 제목',
                  },
                  detail: {
                    type: Type.STRING,
                    description: '구체적인 풀이·적용 방법 설명',
                  },
                },
                required: ['badge', 'title', 'detail'],
              },
            },
          },
          required: ['subtitle', 'formulas', 'steps'],
        },
      },
      required: ['inferredTopic', 'platformLabel', 'keywords', 'bulletPoints', 'visualPack'],
    },
  };

  // Try primary model first; if experiencing temporary high demand (503/429/timeout),
  // fail over cleanly to gemini-3.1-flash-lite so the user still gets fast AI analysis.
  const attemptPlan = [
    { model: PRIMARY_MODEL, timeoutMs: 12000 },
    { model: FALLBACK_MODEL, timeoutMs: 12000 },
    { model: FALLBACK_MODEL, timeoutMs: 12000 },
  ];

  let response = null;
  let lastError: unknown;

  for (let i = 0; i < attemptPlan.length; i++) {
    const { model, timeoutMs } = attemptPlan[i];
    try {
      response = await generateWithTimeout(
        () =>
          ai.models.generateContent({
            model,
            contents: prompt,
            config: requestConfig,
          }),
        timeoutMs
      );
      break;
    } catch (error) {
      lastError = error;
      if (!isTransientOverloadError(error) || i === attemptPlan.length - 1) {
        throw error;
      }
      console.warn(
        `Model ${model} temporarily unavailable (attempt ${i + 1}), switching to fallback...`
      );
      await new Promise((resolve) => setTimeout(resolve, 400));
    }
  }

  if (!response) {
    throw lastError ?? new Error('강의 분석 응답을 받지 못했습니다.');
  }

  const jsonText = (response.text ?? '').trim();
  if (!jsonText) {
    throw new Error('강의 분석 응답이 비어 있습니다. 잠시 후 다시 시도해 주세요.');
  }

  const parsed = JSON.parse(jsonText) as Partial<LectureSummaryOutput>;
  if (!parsed || typeof parsed.inferredTopic !== 'string' || !Array.isArray(parsed.bulletPoints)) {
    throw new Error('강의 분석 결과 형식이 올바르지 않습니다. 다시 시도해 주세요.');
  }

  const inferredTopic = stripEmojis(parsed.inferredTopic) || cleanResolvedTitle || '핵심 개념 정리';

  const platformLabel = cleanResolvedAuthor
    ? `유튜브 강의 · ${cleanResolvedAuthor}`
    : typeof parsed.platformLabel === 'string' && stripEmojis(parsed.platformLabel)
      ? stripEmojis(parsed.platformLabel)
      : '온라인 학습 자료';

  const keywords = Array.isArray(parsed.keywords)
    ? parsed.keywords
        .map((k) => stripEmojis(String(k)).replace(/^#+/, '').trim())
        .filter((k) => k.length >= 2)
        .slice(0, 5)
    : [];

  const bulletPoints = parsed.bulletPoints
    .map((p) => stripEmojis(String(p)))
    .filter(Boolean)
    .slice(0, 4);

  const rawPack = parsed.visualPack;
  const formulas: LectureFormulaItem[] = Array.isArray(rawPack?.formulas)
    ? rawPack.formulas
        .map((f) => ({
          label: stripEmojis(String(f?.label ?? '')),
          expression: stripEmojis(String(f?.expression ?? '')),
          note: stripEmojis(String(f?.note ?? '')),
        }))
        .filter((f) => f.label && f.expression)
        .slice(0, 4)
    : [];

  const steps: LectureStepItem[] = Array.isArray(rawPack?.steps)
    ? rawPack.steps
        .map((s, idx) => ({
          badge: stripEmojis(String(s?.badge ?? '')) || `${idx + 1}단계`,
          title: stripEmojis(String(s?.title ?? '')),
          detail: stripEmojis(String(s?.detail ?? '')),
        }))
        .filter((s) => s.title && s.detail)
        .slice(0, 4)
    : [];

  const visualPack: LectureVisualPack = {
    subtitle:
      (rawPack?.subtitle ? stripEmojis(String(rawPack.subtitle)) : '') ||
      `${inferredTopic} 핵심 공식 및 원리`,
    formulas,
    steps,
  };

  return {
    inferredTopic,
    platformLabel,
    keywords,
    bulletPoints,
    visualPack,
  };
}
