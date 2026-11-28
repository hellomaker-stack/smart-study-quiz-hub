import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  AlertTriangle,
  BookOpen,
  Play,
  Eye,
  EyeOff,
  FileText,
  Link as LinkIcon,
  Sparkles,
  Upload,
  BookmarkCheck,
  Trash2,
  ChevronDown,
  ChevronUp,
  ExternalLink
} from 'lucide-react';

// ============================================================================
// 1. 시각 자료(SVG 그래프·도형·과학 실험 도해) 렌더링 컴포넌트
// ============================================================================

function QuestionVisualFigure({ visual }) {
  if (!visual || !visual.type) return null;

  return (
    <div className="my-4 p-4 rounded-xl border border-slate-200 bg-slate-50/80 flex flex-col items-center">
      {visual.caption && (
        <span className="text-xs font-bold text-slate-600 mb-2.5">{visual.caption}</span>
      )}

      {visual.type === 'linear_graph' && (
        <svg viewBox="0 0 260 200" className="w-full max-w-[260px] h-auto">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="260" height="200" fill="url(#grid)" rx="8" />
          <line x1="20" y1="100" x2="240" y2="100" stroke="#64748b" strokeWidth="1.5" />
          <line x1="130" y1="15" x2="130" y2="185" stroke="#64748b" strokeWidth="1.5" />
          <text x="232" y="94" fontSize="11" fill="#475569" fontWeight="bold">x</text>
          <text x="136" y="24" fontSize="11" fill="#475569" fontWeight="bold">y</text>
          <text x="118" y="113" fontSize="10" fill="#64748b">O</text>
          <line x1="90" y1="180" x2="195" y2="20" stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="170" cy="100" r="4" fill="#dc2626" />
          <text x="174" y="114" fontSize="11" fill="#dc2626" fontWeight="bold">(2, 0)</text>
          <circle cx="130" cy="160" r="4" fill="#0284c7" />
          <text x="90" y="164" fontSize="11" fill="#0284c7" fontWeight="bold">(0, -4)</text>
        </svg>
      )}

      {visual.type === 'quadratic_graph' && (
        <svg viewBox="0 0 260 200" className="w-full max-w-[260px] h-auto">
          <line x1="20" y1="140" x2="240" y2="140" stroke="#64748b" strokeWidth="1.5" />
          <line x1="110" y1="15" x2="110" y2="185" stroke="#64748b" strokeWidth="1.5" />
          <path d="M 65 25 Q 140 215 215 25" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="140" cy="120" r="4.5" fill="#dc2626" />
          <line x1="140" y1="120" x2="140" y2="140" stroke="#94a3b8" strokeDasharray="3 3" />
          <line x1="110" y1="120" x2="140" y2="120" stroke="#94a3b8" strokeDasharray="3 3" />
          <text x="146" y="118" fontSize="11" fill="#dc2626" fontWeight="bold">꼭짓점 (2, 1)</text>
        </svg>
      )}

      {visual.type === 'right_triangle' && (
        <svg viewBox="0 0 260 170" className="w-full max-w-[260px] h-auto">
          <polygon points="60,135 200,135 60,40" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <polyline points="60,120 75,120 75,135" fill="none" stroke="#0284c7" strokeWidth="1.5" />
          <text x="38" y="92" fontSize="12" fontWeight="bold" fill="#0f172a">{visual.heightText || '3cm'}</text>
          <text x="120" y="153" fontSize="12" fontWeight="bold" fill="#0f172a">{visual.baseText || '4cm'}</text>
          <text x="142" y="80" fontSize="12" fontWeight="bold" fill="#dc2626">{visual.hypText || 'x'}</text>
        </svg>
      )}

      {visual.type === 'circle_radius' && (
        <svg viewBox="0 0 240 160" className="w-full max-w-[240px] h-auto">
          <circle cx="120" cy="80" r="56" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="120" cy="80" r="3.5" fill="#0f172a" />
          <line x1="120" y1="80" x2="176" y2="80" stroke="#dc2626" strokeWidth="2.2" />
          <text x="136" y="72" fontSize="12" fontWeight="bold" fill="#dc2626">{visual.radiusText || 'r = 5cm'}</text>
        </svg>
      )}

      {visual.type === 'electric_circuit' && (
        <svg viewBox="0 0 280 155" className="w-full max-w-[280px] h-auto">
          <rect x="45" y="30" width="190" height="95" rx="6" fill="none" stroke="#334155" strokeWidth="2" />
          <rect x="35" y="64" width="20" height="26" fill="#f8fafc" />
          <line x1="33" y1="71" x2="57" y2="71" stroke="#dc2626" strokeWidth="3" />
          <line x1="39" y1="83" x2="51" y2="83" stroke="#0f172a" strokeWidth="3" />
          <text x="12" y="81" fontSize="12" fontWeight="bold" fill="#dc2626">{visual.voltage || '6V'}</text>
          <rect x="82" y="20" width="44" height="20" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <text x="104" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">{visual.r1 || '4Ω'}</text>
          <rect x="158" y="20" width="44" height="20" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <text x="180" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">{visual.r2 || '6Ω'}</text>
        </svg>
      )}

      {visual.type === 'earth_moon_orbit' && (
        <svg viewBox="0 0 280 160" className="w-full max-w-[280px] h-auto">
          <circle cx="65" cy="80" r="24" fill="#fef08a" stroke="#eab308" strokeWidth="2.5" />
          <text x="65" y="84" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#854d0e">태양</text>
          <circle cx="185" cy="80" r="46" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="185" cy="80" r="14" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <text x="185" y="84" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">지구</text>
          <circle cx="185" cy="34" r="7" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <text x="185" y="21" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">가 (상현)</text>
          <circle cx="231" cy="80" r="7" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.5" />
          <text x="243" y="84" textAnchor="start" fontSize="11" fontWeight="bold" fill="#dc2626">나 (보름)</text>
          <circle cx="185" cy="126" r="7" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <text x="185" y="148" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">다 (하현)</text>
        </svg>
      )}

      {visual.type === 'factorization_area' && (
        <svg viewBox="0 0 300 175" className="w-full max-w-[300px] h-auto">
          <rect x="65" y="25" width="90" height="90" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <text x="110" y="74" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#0369a1">a²</text>
          <rect x="155" y="25" width="45" height="90" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <text x="177.5" y="74" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0284c7">ab</text>
          <rect x="65" y="115" width="90" height="45" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <text x="110" y="142" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0284c7">ab</text>
          <rect x="155" y="115" width="45" height="45" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
          <text x="177.5" y="142" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#854d0e">b²</text>
          <text x="110" y="17" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#334155">a</text>
          <text x="177.5" y="17" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#334155">b</text>
          <text x="53" y="74" textAnchor="end" fontSize="12" fontWeight="bold" fill="#334155">a</text>
          <text x="53" y="142" textAnchor="end" fontSize="12" fontWeight="bold" fill="#334155">b</text>
        </svg>
      )}

      {visual.type === 'newton_force' && (
        <svg viewBox="0 0 300 135" className="w-full max-w-[300px] h-auto">
          <line x1="25" y1="100" x2="275" y2="100" stroke="#64748b" strokeWidth="2.5" />
          <rect x="85" y="45" width="75" height="55" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
          <text x="122.5" y="77" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">질량 m</text>
          <line x1="165" y1="72" x2="235" y2="72" stroke="#dc2626" strokeWidth="3.5" />
          <polygon points="235,65 250,72 235,79" fill="#dc2626" />
          <text x="205" y="58" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#dc2626">알짜힘 F</text>
          <text x="122.5" y="32" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0369a1">가속도 a = F / m</text>
        </svg>
      )}

      {visual.type === 'photosynthesis_cycle' && (
        <svg viewBox="0 0 310 155" className="w-full max-w-[310px] h-auto">
          <rect x="20" y="48" width="95" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <text x="67.5" y="73" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#166534">엽록체 (광합성)</text>
          <text x="67.5" y="91" textAnchor="middle" fontSize="10" fill="#15803d">빛에너지 흡수</text>

          <rect x="195" y="48" width="95" height="58" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="242.5" y="73" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#92400e">미토콘드리아</text>
          <text x="242.5" y="91" textAnchor="middle" fontSize="10" fill="#b45309">세포 호흡 (ATP)</text>

          <path d="M 118 56 Q 155 25 192 56" fill="none" stroke="#0284c7" strokeWidth="2.2" />
          <polygon points="189,50 196,58 186,58" fill="#0284c7" />
          <text x="155" y="28" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0369a1">포도당 + 산소(O₂)</text>

          <path d="M 192 98 Q 155 129 118 98" fill="none" stroke="#dc2626" strokeWidth="2.2" />
          <polygon points="121,104 114,96 124,96" fill="#dc2626" />
          <text x="155" y="138" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#b91c1c">이산화탄소(CO₂) + 물</text>
        </svg>
      )}
    </div>
  );
}

function ConceptFormulaAndDiagramCard({ conceptPack }) {
  if (!conceptPack) return null;

  return (
    <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-extrabold text-sky-800 bg-sky-100 px-2.5 py-1 rounded-md">
          핵심 공식 및 도해 정리
        </span>
        <span className="text-xs font-semibold text-slate-500">{conceptPack.subtitle}</span>
      </div>

      {conceptPack.formulas && conceptPack.formulas.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {conceptPack.formulas.map((f, idx) => (
            <div
              key={idx}
              className="bg-white border border-sky-200 rounded-xl p-3.5 shadow-sm flex flex-col justify-between"
            >
              <span className="text-[11px] font-bold text-sky-700">{f.label}</span>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 font-mono bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2 my-1.5 text-center">
                {f.expression}
              </div>
              {f.note && <span className="text-[11px] text-slate-500">{f.note}</span>}
            </div>
          ))}
        </div>
      )}

      {conceptPack.visual && <QuestionVisualFigure visual={conceptPack.visual} />}

      {conceptPack.steps && conceptPack.steps.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-extrabold text-slate-700">
            단계별 원리 및 적용 흐름
          </div>
          <div className="divide-y divide-slate-100">
            {conceptPack.steps.map((st, idx) => (
              <div key={idx} className="p-3 flex items-start gap-2.5 text-xs sm:text-sm">
                <span className="px-2 py-0.5 rounded bg-sky-600 text-white font-extrabold text-[11px] shrink-0 mt-0.5">
                  {st.badge}
                </span>
                <div>
                  <span className="font-bold text-slate-900">{st.title}: </span>
                  <span className="text-slate-700">{st.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 2. 교과 지식 베이스 및 자기주도 자료 분석·문항 생성 유틸리티
// ============================================================================

const CURRICULUM_KNOWLEDGE_BASE = [
  {
    match: ['인수분해'],
    topic: '다항식의 인수분해 핵심 원리',
    keywords: ['인수분해', '공통인수', '완전제곱식', '합차공식', '곱셈공식'],
    visualPack: {
      subtitle: '다항식 전개와 인수분해의 역과정',
      formulas: [
        { label: '공통인수 묶기 (1순위)', expression: 'ma + mb = m(a + b)', note: '모든 항의 공통인수를 가장 먼저 묶습니다.' },
        { label: '완전제곱식 공식', expression: 'a² ± 2ab + b² = (a ± b)²', note: '양끝 제곱항과 가운데 2ab 부호를 확인합니다.' },
        { label: '합차 공식', expression: 'a² - b² = (a + b)(a - b)', note: '제곱의 차는 합과 차의 곱으로 분해됩니다.' },
        { label: '이차식 인수분해', expression: 'x² + (a+b)x + ab = (x+a)(x+b)', note: '합이 일차항 계수, 곱이 상수항인 두 수를 찾습니다.' }
      ],
      visual: { type: 'factorization_area', caption: '완전제곱식 (a + b)² = a² + 2ab + b² 넓이 도해' },
      steps: [
        { badge: '1단계', title: '공통인수 추출', detail: '항이 몇 개이든 공통인수가 있으면 가장 먼저 묶어 냅니다.' },
        { badge: '2단계', title: '항의 개수별 공식 적용', detail: '항이 2개면 합차공식, 항이 3개면 완전제곱식 또는 크로스 인수분해를 적용합니다.' },
        { badge: '3단계', title: '최종 검산', detail: '인수분해된 괄호를 다시 전개하여 원래 다항식과 일치하는지 확인합니다.' }
      ]
    },
    points: [
      '[개념 정의] 하나의 다항식을 두 개 이상의 다항식의 곱으로 나타내는 것을 인수분해라고 하며, 이는 다항식의 전개(곱셈공식)의 역과정입니다.',
      '[핵심 공식] 공통인수 묶기(ma + mb = m(a + b)), 완전제곱식(a² ± 2ab + b² = (a ± b)²), 합차공식(a² - b² = (a + b)(a - b))을 순차적으로 적용합니다.',
      '[출제 포인트] 인수분해의 가장 첫 단계는 항상 모든 항에 들어 있는 공통인수를 먼저 묶어 내는 것이며, 더 이상 인수분해되지 않을 때까지 끝까지 분해해야 합니다.'
    ]
  },
  {
    match: ['일차함수', '기울기', '절편'],
    topic: '일차함수와 그래프의 성질',
    keywords: ['일차함수', '기울기', 'x절편', 'y절편', '평행이동'],
    visualPack: {
      subtitle: '직선의 기울기와 x절편·y절편 좌표 해석',
      formulas: [
        { label: '일차함수 기본식', expression: 'y = ax + b (a ≠ 0)', note: 'a는 기울기, b는 y절편을 나타냅니다.' },
        { label: '기울기 정의 공식', expression: 'a = (y의 증가량) / (x의 증가량)', note: '두 점 (x₁, y₁), (x₂, y₂)에서 (y₂ - y₁)/(x₂ - x₁)' },
        { label: 'x절편 구하기', expression: 'x절편 = -b / a (y = 0 대입)', note: '그래프가 x축과 만나는 점의 x좌표입니다.' },
        { label: '평행 조건', expression: "a = a' 이고 b ≠ b'", note: '기울기가 같고 y절편이 다르면 두 직선은 평행합니다.' }
      ],
      visual: { type: 'linear_graph', caption: 'y = 2x - 4의 x절편 (2, 0)과 y절편 (0, -4) 그래프' },
      steps: [
        { badge: '1단계', title: '절편 좌표 찾기', detail: 'x = 0을 대입해 y절편을 찍고, y = 0을 대입해 x절편을 좌표평면에 표시합니다.' },
        { badge: '2단계', title: '기울기 부호 판별', detail: 'a > 0이면 오른쪽 위로 향하고, a < 0이면 오른쪽 아래로 향하는 직선입니다.' },
        { badge: '3단계', title: '도형 넓이 응용', detail: 'x축·y축으로 둘러싸인 삼각형 넓이는 1/2 × |x절편| × |y절편|으로 계산합니다.' }
      ]
    },
    points: [
      '[개념 정의] y가 x의 함수이고 y = ax + b (a ≠ 0) 꼴로 나타내어질 때 y를 x의 일차함수라고 합니다.',
      '[핵심 공식] 기울기 a는 (y의 값의 증가량) / (x의 값의 증가량)이며, x절편은 y = 0일 때의 x값(-b/a), y절편은 x = 0일 때의 y값(b)입니다.',
      '[출제 포인트] 두 일차함수의 그래프가 서로 평행하면 기울기가 같고(a = a\') y절편이 다르며(b ≠ b\'), 일치하면 기울기와 y절편이 모두 같습니다.'
    ]
  },
  {
    match: ['이차방정식', '근의 공식', '판별식'],
    topic: '이차방정식의 풀이와 근의 성질',
    keywords: ['이차방정식', '인수분해', '근의공식', '판별식', '중근'],
    visualPack: {
      subtitle: '이차방정식 해법과 판별식 부호 조건',
      formulas: [
        { label: '이차방정식 근의 공식', expression: 'x = (-b ± √(b² - 4ac)) / 2a', note: 'ax² + bx + c = 0 (a ≠ 0)의 모든 실근을 구합니다.' },
        { label: '판별식과 근의 개수', expression: 'D = b² - 4ac', note: 'D > 0 (서로 다른 두 근), D = 0 (중근), D < 0 (근 없음)' }
      ],
      visual: { type: 'quadratic_graph', caption: '이차함수 포물선과 꼭짓점의 좌표 관계' },
      steps: [
        { badge: '1단계', title: '표준형 정리', detail: '모든 항을 좌변으로 이항하여 ax² + bx + c = 0 형태로 정리합니다.' },
        { badge: '2단계', title: '해법 선택', detail: '좌변이 인수분해되면 AB = 0 성질을 쓰고, 안 되면 근의 공식에 대입합니다.' }
      ]
    },
    points: [
      '[개념 정의] 모든 항을 좌변으로 이항하여 정리한 식이 ax² + bx + c = 0 (a ≠ 0) 꼴이 되는 방정식을 x에 대한 이차방정식이라고 합니다.',
      '[핵심 공식] 인수분해가 되지 않을 때는 근의 공식 x = (-b ± √(b² - 4ac)) / 2a를 이용하며, b² - 4ac = 0일 때 중근을 가집니다.',
      '[출제 포인트] 두 수 α, β를 근으로 하고 x²의 계수가 a인 이차방정식은 a(x - α)(x - β) = 0 형태로 식을 세울 수 있습니다.'
    ]
  },
  {
    match: ['피타고라스', '직각삼각형'],
    topic: '피타고라스 정리와 직각삼각형',
    keywords: ['피타고라스정리', '직각삼각형', '빗변', '직각변', '제곱의합'],
    visualPack: {
      subtitle: '직각삼각형 세 변의 길이 관계',
      formulas: [
        { label: '피타고라스 핵심 공식', expression: 'a² + b² = c² (c는 빗변)', note: '직각을 낀 두 변 제곱의 합은 빗변의 제곱과 같습니다.' },
        { label: '자주 쓰이는 자연수 비', expression: '3:4:5 / 5:12:13 / 8:15:17', note: '비율을 외워 두면 암산으로 빗변을 즉시 구할 수 있습니다.' }
      ],
      visual: { type: 'right_triangle', caption: '직각삼각형의 두 직각변(3cm, 4cm)과 빗변(x cm)', heightText: '3cm', baseText: '4cm', hypText: 'x = 5cm' },
      steps: [
        { badge: '1단계', title: '빗변 위치 확인', detail: '직각(90°)과 마주 보는 가장 긴 변이 빗변(c)인지 먼저 확인합니다.' },
        { badge: '2단계', title: '제곱식 대입', detail: '빗변을 구할 때는 a² + b² = c², 나머지 한 변을 구할 때는 c² - a² = b²을 사용합니다.' }
      ]
    },
    points: [
      '[개념 정의] 직각삼각형에서 직각을 낀 두 변의 길이를 각각 a, b라 하고 빗변의 길이를 c라 하면 a² + b² = c²이 성립합니다.',
      '[핵심 공식] 자주 출제되는 자연수 세 쌍인 (3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17)을 익혀 두면 풀이 시간을 크게 단축할 수 있습니다.',
      '[출제 포인트] 가장 긴 변의 제곱이 나머지 두 변의 제곱의 합보다 작으면 예각삼각형, 같으면 직각삼각형, 크면 둔각삼각형이 됩니다.'
    ]
  },
  {
    match: ['전기', '자기', '옴의 법칙', '저항', '전류'],
    topic: '전류·전압·저항과 옴의 법칙',
    keywords: ['전류', '전압', '전기저항', '옴의법칙', '직렬병렬'],
    visualPack: {
      subtitle: '전기 회로에서 전류·전압·저항의 비례 관계',
      formulas: [
        { label: '옴의 법칙 (전류 계산)', expression: 'I = V / R  (단위: A)', note: '전류(I)는 전압(V)에 비례하고 저항(R)에 반비례합니다.' },
        { label: '직렬연결 합성 저항', expression: 'R_전체 = R₁ + R₂', note: '직렬연결에서는 각 저항에 흐르는 전류의 세기가 일정합니다.' }
      ],
      visual: { type: 'electric_circuit', caption: '전압 6V와 직렬 저항(4Ω, 6Ω) 회로도', voltage: '6V', r1: '4Ω', r2: '6Ω' },
      steps: [
        { badge: '1단계', title: '연결 방식 파악', detail: '저항이 한 줄로 이어진 직렬인지, 갈라진 병렬인지 회로도를 먼저 확인합니다.' },
        { badge: '2단계', title: '전체 저항 합산', detail: '직렬은 R₁ + R₂로 더하고, 병렬은 1/R = 1/R₁ + 1/R₂로 합성 저항을 구합니다.' },
        { badge: '3단계', title: '전류·전압 산출', detail: 'I = V / R 공식에 전체 전압과 합성 저항을 대입하여 전류를 계산합니다.' }
      ]
    },
    points: [
      '[개념 정의] 전류(I)는 전하의 흐름이며, 전압(V)은 전류를 흐르게 하는 능력, 저항(R)은 전류의 흐름을 방해하는 정도입니다.',
      '[핵심 공식] 옴의 법칙에 의해 회로에 흐르는 전류의 세기는 전압에 비례하고 저항에 반비례합니다(I = V / R, V = I × R).',
      '[출제 포인트] 직렬연결에서는 전체 저항이 각 저항의 합(R = R₁ + R₂)으로 커지고, 병렬연결에서는 전체 저항이 각 저항보다 작아집니다.'
    ]
  },
  {
    match: ['뉴턴', '운동 법칙', '가속도', '관성', '작용 반작용'],
    topic: '뉴턴의 운동 법칙과 가속도',
    keywords: ['관성법칙', '가속도법칙', '작용반작용', '알짜힘', '질량'],
    visualPack: {
      subtitle: '힘·질량·가속도의 역학적 관계 (F = ma)',
      formulas: [
        { label: '뉴턴 제2법칙 (가속도 법칙)', expression: 'F = m × a  →  a = F / m', note: '알짜힘(N) = 질량(kg) × 가속도(m/s²)' },
        { label: '제1법칙 (관성 조건)', expression: '알짜힘 F = 0  →  가속도 a = 0', note: '정지 물체는 계속 정지, 운동 물체는 등속 직선 운동 유지' }
      ],
      visual: { type: 'newton_force', caption: '질량 m인 물체에 알짜힘 F가 작용할 때의 가속도 방향' },
      steps: [
        { badge: '1단계', title: '알짜힘 합산', detail: '같은 방향의 힘은 더하고, 반대 방향의 힘은 빼서 물체에 작용하는 알짜힘(F)을 구합니다.' },
        { badge: '2단계', title: '공식 대입', detail: 'a = F / m 식에 알짜힘(N)과 질량(kg)을 대입하여 가속도 크기를 구합니다.' }
      ]
    },
    points: [
      '[제1법칙·관성] 물체에 작용하는 알짜힘이 0이면 정지한 물체는 계속 정지해 있고, 운동하던 물체는 등속 직선 운동을 계속합니다.',
      '[제2법칙·가속도] 물체의 가속도(a)는 작용하는 알짜힘(F)에 비례하고 질량(m)에 반비례합니다(F = ma).',
      '[제3법칙·작용반작용] 두 물체 사이에 작용하는 힘은 크기가 같고 방향이 반대이며, 반드시 서로 다른 물체에 동시에 작용합니다.'
    ]
  },
  {
    match: ['광합성', '세포 호흡', '엽록체', '미토콘드리아'],
    topic: '식물의 광합성과 세포 호흡의 비교',
    keywords: ['광합성', '엽록체', '포도당', '세포호흡', '미토콘드리아'],
    visualPack: {
      subtitle: '물질의 합성과 에너지 전환 과정 비교',
      formulas: [
        { label: '광합성 반응식 (엽록체)', expression: '물 + 이산화탄소 + 빛 → 포도당 + 산소', note: '빛에너지를 화학 에너지(포도당)로 저장합니다.' },
        { label: '세포 호흡 반응식 (미토콘드리아)', expression: '포도당 + 산소 → 물 + 이산화탄소 + ATP', note: '양분을 분해하여 생명 활동 에너지를 방출합니다.' }
      ],
      visual: { type: 'photosynthesis_cycle', caption: '엽록체(광합성)와 미토콘드리아(세포 호흡)의 물질 순환' },
      steps: [
        { badge: '장소 비교', title: '광합성은 엽록체, 호흡은 미토콘드리아', detail: '광합성은 엽록체가 있는 식물 세포에서만, 세포 호흡은 모든 살아 있는 세포에서 일어납니다.' },
        { badge: '시간 비교', title: '빛 유무에 따른 차이', detail: '광합성은 빛이 있는 낮에만 일어나지만, 세포 호흡은 낮과 밤 항상 일어납니다.' }
      ]
    },
    points: [
      '[개념 정의] 광합성은 식물의 엽록체에서 빛에너지를 이용해 물과 이산화 탄소로 포도당과 산소를 만드는 과정입니다.',
      '[원리 비교] 세포 호흡은 미토콘드리아에서 포도당과 산소를 분해하여 생명 활동에 필요한 에너지(ATP)와 물, 이산화 탄소를 방출하는 과정입니다.',
      '[출제 포인트] 광합성은 빛이 있을 때만 일어나지만, 세포 호흡은 낮과 밤 구분 없이 살아 있는 모든 세포에서 항상 일어납니다.'
    ]
  }
];

const URL_TOKEN_TRANSLATIONS = {
  factorization: '다항식의 인수분해',
  quadratic: '이차방정식과 이차함수',
  linear: '일차함수와 그래프',
  pythagoras: '피타고라스 정리',
  trigonometry: '삼각함수',
  calculus: '함수의 극한과 미분',
  derivative: '미분법',
  integral: '적분법',
  newton: '뉴턴의 운동 법칙',
  electricity: '전기와 자기',
  photosynthesis: '광합성과 세포 호흡',
  respiration: '세포 호흡',
  constitution: '헌법과 기본권',
  democracy: '민주주의와 정치',
  grammar: '영문법 핵심 정리'
};

const customMaterialGenerator = {
  async fetchYoutubeMetadata(url) {
    try {
      const ytMatch = url.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
      );
      if (!ytMatch) return null;

      const canonicalUrl = `https://www.youtube.com/watch?v=${ytMatch[1]}`;
      const endpoints = [
        `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`,
        `https://noembed.com/embed?url=${encodeURIComponent(canonicalUrl)}`
      ];

      for (const ep of endpoints) {
        try {
          const res = await fetch(ep);
          if (res && res.ok) {
            const meta = await res.json();
            if (meta && meta.title) {
              return {
                title: this.stripEmojis(String(meta.title)),
                author: meta.author_name ? this.stripEmojis(String(meta.author_name)) : ''
              };
            }
          }
        } catch (e) {
          // 다음 엔드포인트 시도
        }
      }
      return null;
    } catch (err) {
      return null;
    }
  },

  stripEmojis(text) {
    return String(text || '')
      .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  },

  buildGenericVisualPack(topic, keywords) {
    const cleanTopic = this.stripEmojis(topic) || '핵심 개념';
    const k1 = this.stripEmojis(keywords[0]) || '핵심 개념';
    const k2 = this.stripEmojis(keywords[1]) || '원리 조건';
    const k3 = this.stripEmojis(keywords[2]) || '실전 적용';
    return {
      subtitle: `${cleanTopic} 핵심 구조 도식`,
      formulas: [
        {
          label: '핵심 개념 연결 구조',
          expression: `${k1} · ${k2} → ${k3}`,
          note: '정의와 성립 조건을 결합해 문제 상황에 적용합니다.'
        }
      ],
      visual: null,
      steps: [
        { badge: '1단계', title: '개념 파악', detail: `'${k1}'의 정확한 뜻과 기본 성질을 먼저 확인합니다.` },
        { badge: '2단계', title: '조건 대조', detail: `'${k2}'가 주어졌을 때 어떤 변화나 결과가 나타나는지 연결합니다.` },
        { badge: '3단계', title: '유형 적용', detail: `'${k3}' 관련 대표 문항에서 예외 조건과 단위를 점검합니다.` }
      ]
    };
  },

  async summarizeLectureLinkAsync({ title, sourceUrl, rawText }) {
    const cleanUrl = (sourceUrl || '').trim();
    const cleanTitle = this.stripEmojis(title);
    const cleanText = this.stripEmojis(rawText);

    let resolvedTitle = cleanTitle;
    let resolvedAuthor = '';

    if (cleanUrl && /youtube\.com|youtu\.be/i.test(cleanUrl)) {
      const ytMeta = await this.fetchYoutubeMetadata(cleanUrl);
      if (ytMeta && ytMeta.title) {
        if (!resolvedTitle) {
          resolvedTitle = ytMeta.title;
        }
        resolvedAuthor = ytMeta.author;
      }
    }

    const response = await fetch('/api/summarize-lecture', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sourceUrl: cleanUrl,
        resolvedTitle,
        resolvedAuthor,
        rawText: cleanText
      })
    });

    const parsed = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(
        (parsed && typeof parsed.error === 'string' && parsed.error) ||
          '강의 내용을 분석하는 중 서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
      );
    }

    if (!parsed || !parsed.inferredTopic || !Array.isArray(parsed.bulletPoints)) {
      throw new Error('강의 분석 결과를 불러오지 못했습니다. 다시 시도해 주세요.');
    }

    const cleanInferred = this.stripEmojis(parsed.inferredTopic);
    const finalTopic = cleanTitle || cleanInferred || resolvedTitle || '핵심 개념 정리';
    const finalKeywords = (Array.isArray(parsed.keywords) ? parsed.keywords : [])
      .map((k) => this.stripEmojis(k).replace(/^#+/, '').trim())
      .filter(Boolean)
      .slice(0, 5);
    const finalBullets = parsed.bulletPoints
      .map((p) => this.stripEmojis(p))
      .filter(Boolean)
      .slice(0, 4);
    const compiledSummaryText = finalBullets
      .map((p) => p.replace(/^\[[^\]]+\]\s*/, ''))
      .join(' ');

    const combinedCheck = `${cleanTitle} ${cleanInferred} ${resolvedTitle} ${cleanText}`;
    const matchedKb = CURRICULUM_KNOWLEDGE_BASE.find((entry) =>
      entry.match.some((kw) => combinedCheck.includes(kw))
    );

    const serverPack = parsed.visualPack;
    const hasServerVisualPack =
      serverPack &&
      ((Array.isArray(serverPack.formulas) && serverPack.formulas.length > 0) ||
        (Array.isArray(serverPack.steps) && serverPack.steps.length > 0));

    const visualPack = hasServerVisualPack
      ? {
          subtitle: this.stripEmojis(serverPack.subtitle) || `${finalTopic} 핵심 공식 및 원리`,
          formulas: (serverPack.formulas || []).map((f) => ({
            label: this.stripEmojis(f.label),
            expression: this.stripEmojis(f.expression),
            note: this.stripEmojis(f.note)
          })),
          visual: matchedKb?.visualPack?.visual || null,
          steps: (serverPack.steps || []).map((s, idx) => ({
            badge: this.stripEmojis(s.badge) || `${idx + 1}단계`,
            title: this.stripEmojis(s.title),
            detail: this.stripEmojis(s.detail)
          }))
        }
      : matchedKb?.visualPack || this.buildGenericVisualPack(finalTopic, finalKeywords);

    return {
      inferredTopic: finalTopic,
      platformLabel: resolvedAuthor
        ? `유튜브 강의 · ${resolvedAuthor}`
        : this.stripEmojis(parsed.platformLabel) || '온라인 학습 자료',
      sourceUrl: cleanUrl,
      keywords: finalKeywords,
      bulletPoints: finalBullets,
      visualPack,
      compiledSummaryText
    };
  },

  summarizeLectureLink({ title, sourceUrl, rawText, authorName }) {
    const cleanUrl = (sourceUrl || '').trim();
    const cleanTitle = (title || '').trim();
    const cleanText = (rawText || '').trim();

    let platformLabel = authorName ? `유튜브 강의 · ${authorName}` : '온라인 학습 자료';
    let urlPathnameWords = [];

    if (cleanUrl) {
      try {
        const parsed = new URL(cleanUrl.startsWith('http') ? cleanUrl : `https://${cleanUrl}`);
        const host = parsed.hostname.toLowerCase();
        if (host.includes('youtube.com') || host.includes('youtu.be')) {
          platformLabel = authorName ? `유튜브 강의 · ${authorName}` : '유튜브(YouTube) 동영상 강의';
        } else if (host.includes('ebs')) {
          platformLabel = 'EBS 교육방송 강의';
        } else if (host.includes('wikipedia.org')) {
          platformLabel = '위키백과 개념 백과';
        } else if (host.includes('naver.com') || host.includes('tistory.com')) {
          platformLabel = '학습 요약 블로그·포스트';
        }

        const pathSegments = decodeURIComponent(parsed.pathname)
          .split(/[\/\-_]+/)
          .map((w) => w.trim())
          .filter(
            (w) =>
              w.length >= 2 &&
              !['watch', 'embed', 'shorts', 'channel', 'playlist', 'wiki', 'blog', 'post', 'ko', 'en', 'html', 'php'].includes(w.toLowerCase()) &&
              !/^[a-zA-Z0-9_-]{8,}$/.test(w)
          );
        urlPathnameWords = pathSegments;
      } catch (e) {
        // URL 파싱 실패 무시
      }
    }

    let inferredTopic = cleanTitle;
    if (!inferredTopic) {
      const translatedFromPath = urlPathnameWords
        .map((w) => URL_TOKEN_TRANSLATIONS[w.toLowerCase()] || (/[가-힣]/.test(w) ? w : ''))
        .filter(Boolean);

      if (translatedFromPath.length > 0) {
        inferredTopic = translatedFromPath.join(' · ');
      } else if (cleanText) {
        const firstSentence = cleanText.split(/[.!?\n]/)[0].trim();
        inferredTopic = firstSentence.slice(0, 28) || '핵심 개념 정리 노트';
      } else {
        inferredTopic = '온라인 강의 핵심 개념 정리';
      }
    }

    const searchTarget = `${inferredTopic} ${cleanText}`;
    const matchedKnowledge = CURRICULUM_KNOWLEDGE_BASE.find((entry) =>
      entry.match.some((kw) => searchTarget.includes(kw))
    );

    const stopWords = new Set([
      '그리고', '하지만', '또한', '대한', '통해', '위해', '경우', '때문',
      '중3', '중2', '중1', '고1', '고2', '고3', '초등', '중등', '고등', '강의', '정리', '요약', '수포자', '필수시청'
    ]);

    const meaningfulTokens = [];
    const rawWords = `${inferredTopic} ${cleanText}`
      .replace(/[^\w\s가-힣]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !stopWords.has(w) && !/^[a-zA-Z0-9_-]{8,}$/.test(w));

    rawWords.forEach((w) => {
      if (!meaningfulTokens.includes(w)) {
        meaningfulTokens.push(w);
      }
    });

    const finalKeywords = matchedKnowledge
      ? matchedKnowledge.keywords
      : meaningfulTokens.length >= 2
        ? meaningfulTokens.slice(0, 4)
        : ['핵심개념', '원리이해', '유형적용'];

    const sentences = cleanText
      .split(/[.!?\n]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 12);

    let bulletPoints = [];
    if (sentences.length >= 3) {
      bulletPoints = [
        `[핵심 개념] ${sentences[0]}.`,
        `[원리 정리] ${sentences[1]}.`,
        `[실전 적용] ${sentences[2]}.`
      ];
    } else if (matchedKnowledge) {
      bulletPoints = matchedKnowledge.points;
    } else {
      const mainKeyword = finalKeywords[0] || inferredTopic;
      const subKeyword = finalKeywords[1] || '기초 원리';
      bulletPoints = [
        `[개념 정의] '${inferredTopic}' 단원의 중심 개념인 '${mainKeyword}'의 뜻과 성립 조건을 정확히 구분합니다.`,
        `[원리 분석] '${mainKeyword}'과 '${subKeyword}' 사이의 인과 관계 및 변화 과정을 단계별로 이해하는 것이 핵심입니다.`,
        `[출제 포인트] 대표적인 기본 유형과 조건이 변형된 응용 문항을 구분하여 풀이 과정을 연습합니다.`
      ];
    }

    const compiledSummaryText = bulletPoints
      .map((p) => p.replace(/^\[[^\]]+\]\s*/, ''))
      .join(' ');

    const visualPack =
      matchedKnowledge?.visualPack || this.buildGenericVisualPack(inferredTopic, finalKeywords);

    return {
      inferredTopic,
      platformLabel,
      sourceUrl: cleanUrl,
      keywords: finalKeywords,
      bulletPoints,
      visualPack,
      compiledSummaryText
    };
  },

  extractQuestionsFromText({ title, sourceUrl, rawText, count, difficulty }) {
    const cleanText = (rawText || '').replace(/\r\n/g, '\n').trim();
    const topicTitle = (title || '').trim() || '내 학습 자료 요약';

    const sentences = cleanText
      .split(/[.!?\n]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 12);

    const stopWords = new Set([
      '그리고', '하지만', '그러나', '따라서', '또한', '대한', '통해', '위해',
      '경우', '때문', '것이다', '있다', '없다', '한다', '된다', '이다', '있는',
      '하는', '되는', '같은', '이러한', '이것', '그것', '모든', '각각', '서로'
    ]);

    const wordFreq = new Map();
    const allWords = cleanText.match(/[가-힣a-zA-Z0-9]{2,}/g) || [];
    allWords.forEach((w) => {
      if (!stopWords.has(w) && !/^\d+$/.test(w)) {
        wordFreq.set(w, (wordFreq.get(w) || 0) + 1);
      }
    });

    const keywordPool = Array.from(wordFreq.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([word]) => word);

    const fallbackKeywords = ['핵심개념', '인과관계', '비례원리', '기본성질', '구조적특징', '상호작용'];
    while (keywordPool.length < 8) {
      keywordPool.push(fallbackKeywords[keywordPool.length % fallbackKeywords.length]);
    }

    const generated = [];
    const safeSentences =
      sentences.length > 0
        ? sentences
        : [
            `${topicTitle}의 핵심 원리는 기본 개념을 정확히 이해하고 조건에 맞게 적용하는 것이다.`,
            `${topicTitle}에서는 원인에 따른 결과의 변화 규칙을 파악하는 것이 가장 중요하다.`
          ];

    for (let i = 0; i < count; i++) {
      const sentence = safeSentences[i % safeSentences.length];
      const wordsInSentence = (sentence.match(/[가-힣a-zA-Z0-9]{2,}/g) || []).filter(
        (w) => !stopWords.has(w) && w.length >= 2
      );

      const targetKeyword =
        wordsInSentence[wordsInSentence.length - 1] ||
        wordsInSentence[0] ||
        keywordPool[i % keywordPool.length];

      const blankSentence = sentence.includes(targetKeyword)
        ? sentence.replace(targetKeyword, '(      )')
        : `${sentence} — 이 설명의 핵심 용어는 (      )이다.`;

      const isShort = i >= Math.ceil(count * 0.7);
      const itemDiff =
        i < Math.ceil(count * 0.34)
          ? '기본'
          : i < Math.ceil(count * 0.68)
            ? '응용'
            : difficulty === '기본'
              ? '응용'
              : '심화';

      const distractors = keywordPool
        .filter((kw) => kw !== targetKeyword)
        .slice(i % 3, (i % 3) + 3);
      while (distractors.length < 3) {
        distractors.push(`관련개념${distractors.length + 1}`);
      }

      const options = [targetKeyword, ...distractors].sort(() => Math.random() - 0.5);

      generated.push({
        id: `CUSTOM_${Date.now()}_${i}`,
        subject: '자기주도',
        grade: '맞춤자료',
        semester: sourceUrl ? '링크분석' : '자료학습',
        unit: topicTitle,
        difficulty: itemDiff,
        type: isShort ? 'short' : 'multiple',
        question: `[자료 기반 문제 ${i + 1}] 다음 설명의 빈칸에 들어갈 가장 알맞은 핵심 용어는 무엇입니까?\n"${blankSentence}"`,
        options: isShort ? undefined : options,
        answer: targetKeyword,
        acceptableAnswers: [targetKeyword, targetKeyword.replace(/\s+/g, '')],
        inputHint: '자료 본문에 제시된 핵심 용어를 정확히 입력하세요.',
        explanation: `원문 핵심 문장: "${sentence}"에서 핵심 개념어는 '${targetKeyword}'입니다.`,
        score: 20
      });
    }

    return generated;
  },

  buildSolvingStrategy(question) {
    const subj = question.subject || '일반';
    const isShort = question.type === 'short';

    const combinedText = `${question.unit || ''} ${question.question || ''} ${question.explanation || ''}`;
    const matchedKb = CURRICULUM_KNOWLEDGE_BASE.find((entry) =>
      entry.match.some((kw) => combinedText.includes(kw))
    );

    let approachStep = '문장의 핵심 조건과 묻고자 하는 개념을 먼저 밑줄 그으며 파악합니다.';
    let mistakeTip = '지문의 부정 표현(옳지 않은 것, 아닌 것)이나 단위 표기를 끝까지 확인하세요.';
    let formulaBox = null;

    if (subj === '수학') {
      approachStep =
        '주어진 수식·그래프·도형의 조건을 변수로 정리한 뒤, 해당 단원의 핵심 공식에 차례대로 대입하여 식을 세웁니다.';
      mistakeTip =
        '부호(+, -) 변환과 분수·소수 계산 실수를 줄이기 위해 중간 풀이 과정을 한 줄씩 적어 검산하세요.';
      formulaBox = matchedKb?.visualPack?.formulas?.[0] || {
        label: '수학 핵심 풀이 공식',
        expression: question.explanation,
        note: '조건식을 먼저 세운 뒤 미지수 값을 순서대로 대입하세요.'
      };
    } else if (subj === '과학') {
      approachStep =
        '실험 자료·회로도·모식도에서 변인(원인)과 현상(결과)의 관계를 먼저 찾고, 적용되는 과학 법칙과 연결합니다.';
      mistakeTip =
        '단위(Ω, V, A, ℃, cm 등) 환산과 비례·반비례 방향을 반대로 해석하지 않도록 주의하세요.';
      formulaBox = matchedKb?.visualPack?.formulas?.[0] || {
        label: '과학 핵심 원리 · 관계식',
        expression: question.explanation,
        note: '조작 변인(원인)에 따른 종속 변인(결과)의 비례/반비례 관계를 확인하세요.'
      };
    } else if (subj === '국어') {
      approachStep =
        '제시된 예문이나 발문의 중심 화제를 파악한 뒤, 선택지의 설명이 원문의 문법·문학 원리와 정확히 일치하는지 대조합니다.';
      mistakeTip =
        '음운 변동이나 품사 판별 문제는 형태소 분석과 기본형 복원을 먼저 수행한 뒤 판단하세요.';
      formulaBox = {
        label: '국어 분석 도식',
        expression: '[발문 핵심 조건]  →  [원문 근거 대조]  →  [오답 선지 소거]',
        note: '보기에서 핵심 개념어와 어긋나는 서술어를 먼저 찾아 지우세요.'
      };
    } else if (subj === '영어') {
      approachStep =
        '문장의 주어와 동사를 먼저 찾아 시제·수일치를 확인하고, 빈칸 앞뒤의 전치사·접속사·준동사 구조를 분석합니다.';
      mistakeTip =
        '불규칙 동사 변화형과 관계사·접속사의 쓰임을 문맥 해석과 함께 이중으로 점검하세요.';
      formulaBox = {
        label: '영어 문장 구조 공식',
        expression: '주어(S) + 동사(V) + [수식어구 / 준동사 / 접속사절]',
        note: '동사의 시제, 태(능동/수동), 수일치를 가장 먼저 확인하세요.'
      };
    } else if (subj === '사회') {
      approachStep =
        '시대적 배경·지리적 위치·제도적 원리를 구분하고, 각 개념이 가진 고유한 기능과 인과 관계를 연결합니다.';
      mistakeTip =
        '유사한 제도나 역사적 사건의 시기·주체를 혼동하지 않도록 핵심 키워드별로 묶어 정리하세요.';
      formulaBox = {
        label: '사회 인과 관계 도식',
        expression: '[배경 · 위치 · 제도]  →  [핵심 기능]  →  [사회적 영향]',
        note: '시대 순서와 제도별 주체(입법·행정·사법 등)를 구분해 기억하세요.'
      };
    } else if (subj === '자기주도') {
      approachStep =
        '학습 자료 원문의 문맥 흐름을 읽고, 빈칸 앞뒤에 놓인 서술어와 수식어가 가리키는 핵심 개념어를 도출합니다.';
      mistakeTip =
        '자료에 등장한 고유 용어의 정확한 철자와 띄어쓰기를 다시 한번 확인하세요.';
      formulaBox = matchedKb?.visualPack?.formulas?.[0] || {
        label: '핵심 요약 적용 공식',
        expression: question.explanation,
        note: '원문 문맥의 인과 관계와 핵심 용어를 연결하여 답안을 도출합니다.'
      };
    }

    const executionStep = isShort
      ? `단답형 문항이므로 도출된 핵심 답안('${question.answer}')을 입력 형식(${question.inputHint})에 맞춰 정확히 기입합니다.`
      : `도출한 핵심 원리(${question.explanation})를 기준으로 4개의 선택지 중 오답 근거가 있는 보기를 하나씩 소거하여 정답을 확정합니다.`;

    return {
      conceptFocus: `${question.grade} ${question.subject} · [${question.unit}] 핵심 원리 적용`,
      formulaBox,
      visual: question.visual || matchedKb?.visualPack?.visual || null,
      step1: approachStep,
      step2: executionStep,
      step3: mistakeTip
    };
  }
};

// ============================================================================
// 3. 교육과정 편성 및 문항 데이터 (초1~고3 국어·영어·수학·사회·과학)
// ============================================================================

const SUBJECTS = ['국어', '영어', '수학', '사회', '과학'];

const GRADE_GROUPS = [
  { group: '초등학교', grades: ['초1', '초2', '초3', '초4', '초5', '초6'] },
  { group: '중학교', grades: ['중1', '중2', '중3'] },
  { group: '고등학교', grades: ['고1', '고2', '고3'] }
];

const SEMESTERS = ['1학기', '2학기'];
const DIFFICULTY_LEVELS = ['기본', '응용', '심화'];

const CURRICULUM_MAP = {
  국어: {
    초1: { '1학기': ['바른 자세로 읽고 쓰기', '자음자와 모음자'], '2학기': ['문장 부호와 띄어쓰기', '인물의 마음 짐작하기'] },
    초2: { '1학기': ['인물의 말과 행동', '낱말의 뜻 짐작하기'], '2학기': ['이야기의 흐름 정리', '바르고 고운 말 사용'] },
    초3: { '1학기': ['문단의 짜임', '높임 표현 바르게 쓰기'], '2학기': ['글의 중심 생각 찾기', '국어사전 활용하기'] },
    초4: { '1학기': ['이야기의 구성 요소', '사실과 의견 구분하기'], '2학기': ['낱말의 의미 관계', '알맞은 낱말과 문장 호응'] },
    초5: { '1학기': ['대화의 원리와 공감', '글의 요약하기'], '2학기': ['관용 표현의 활용', '매체 자료의 비판적 이해'] },
    초6: { '1학기': ['비유적 표현의 효과', '주장과 근거의 타당성'], '2학기': ['관점에 따른 글 비교', '고쳐쓰기의 원리'] },
    중1: { '1학기': ['시의 운율과 비유', '품사의 분류와 특성'], '2학기': ['어휘의 체계와 양상', '설명 방법 파악하기'] },
    중2: { '1학기': ['음운의 변동 기초', '소설의 시점과 서술자'], '2학기': ['담화의 개념과 구성 요소', '매체 언어의 표현 방법'] },
    중3: { '1학기': ['문장의 짜임과 호응', '논증 방법의 이해'], '2학기': ['음운 변동과 한글 맞춤법', '고전 문학의 현대적 해석'] },
    고1: { '1학기': ['음운 변동과 표기 원리', '현대시의 화자와 정서'], '2학기': ['문법 요소(높임·시제·피동)', '중세 국어의 특징'] },
    고2: { '1학기': ['문학의 갈래와 표현 기법', '독서의 방법과 추론'], '2학기': ['화법과 작문의 원리', '비판적 읽기와 논증 분석'] },
    고3: { '1학기': ['독서 지문 구조와 논리 추론', '고전 시가와 산문 심화'], '2학기': ['언어와 매체 통합 분석', '현대 문학 복합 지문 해석'] }
  },
  영어: {
    초1: { '1학기': ['알파벳 대소문자와 기초 파닉스', '인사와 자기소개 표현'], '2학기': ['숫자와 색깔 어휘', '사물의 이름 묻고 답하기'] },
    초2: { '1학기': ['가족과 친구 호칭', '감정과 상태 표현하기'], '2학기': ['동작 동사와 능력(can) 표현', '요일과 날씨 묻기'] },
    초3: { '1학기': ['인사 및 안부 묻기', '사물의 소유와 지시대명사'], '2학기': ['좋아하는 음식과 취미 표현', '숫자와 나이·시간 표현'] },
    초4: { '1학기': ['현재진행형 동작 묘사', '위치 전치사(in, on, under)'], '2학기': ['가격 묻기와 쇼핑 표현', '장소 안내와 길 찾기'] },
    초5: { '1학기': ['빈도부사와 일상생활', '미래 계획(be going to)'], '2학기': ['과거 시제(was/were, -ed)', '비교급 기본 표현'] },
    초6: { '1학기': ['이유 묻고 답하기(Why-Because)', '최상급과 경험 표현'], '2학기': ['의무와 조언(should/must)', '중학 연계 기초 문장 구조'] },
    중1: { '1학기': ['be동사와 일반동사의 현재형', '인칭대명사와 명사의 복수형'], '2학기': ['조동사(can, will, must)', '과거 시제와 현재진행형'] },
    중2: { '1학기': ['to부정사의 명사·형용사·부사적 용법', '동명사와 목적어 취하는 동사'], '2학기': ['현재완료 시제의 4가지 용법', '비교급과 최상급 구문'] },
    중3: { '1학기': ['관계대명사와 관계부사', '수동태의 시제별 형태'], '2학기': ['분사구문과 가정법 과거', '접속사와 간접의문문'] },
    고1: { '1학기': ['문장의 5형식과 준동사 심화', '관계사절과 전치사+관계대명사'], '2학기': ['가정법과 조동사+have p.p.', '분사구문과 도치·강조 구문'] },
    고2: { '1학기': ['주제·요지·제목 추론 독해', '어법성 판단 핵심 포인트'], '2학기': ['빈칸 추론과 논리적 연결어', '문장 삽입과 글의 순서 배열'] },
    고3: { '1학기': ['고난도 빈칸 추론과 함축 의미', '장문 독해와 요약문 완성'], '2학기': ['실전 어법 및 어휘 적절성', '수능 연계 복합 구문 독해'] }
  },
  수학: {
    초1: { '1학기': ['9까지의 수와 덧셈·뺄셈', '여러 가지 모양'], '2학기': ['100까지의 수', '시계 보기와 규칙 찾기'] },
    초2: { '1학기': ['세 자리 수와 덧셈·뺄셈', '곱셈의 기초'], '2학기': ['곱셈구구', '길이와 시각'] },
    초3: { '1학기': ['나눗셈의 기초', '분수와 소수'], '2학기': ['곱셈과 나눗셈 응용', '원과 들이·무게'] },
    초4: { '1학기': ['큰 수와 각도', '곱셈과 나눗셈'], '2학기': ['분수의 덧셈과 뺄셈', '삼각형과 사각형'] },
    초5: { '1학기': ['약수와 배수', '약분과 통분'], '2학기': ['분수의 곱셈', '평균과 가능성'] },
    초6: { '1학기': ['분수와 소수의 나눗셈', '비와 비율'], '2학기': ['비례식과 비례배분', '원의 넓이'] },
    중1: { '1학기': ['소인수분해', '일차방정식'], '2학기': ['기본 도형과 작도', '통계와 자료의 정리'] },
    중2: { '1학기': ['연립일차방정식', '일차함수와 그래프'], '2학기': ['삼각형과 사각형의 성질', '피타고라스 정리와 확률'] },
    중3: { '1학기': ['제곱근과 실수', '인수분해와 이차방정식'], '2학기': ['이차함수와 그래프', '삼각비와 원의 성질'] },
    고1: { '1학기': ['다항식의 연산과 나머지정리', '복소수와 이차방정식'], '2학기': ['집합과 명제', '함수와 유리·무리함수'] },
    고2: { '1학기': ['지수함수와 로그함수', '삼각함수와 수열'], '2학기': ['함수의 극한과 연속', '미분법과 적분법'] },
    고3: { '1학기': ['수열의 극한과 급수', '미적분 심화 활용'], '2학기': ['확률과 통계 핵심', '기하와 벡터 기초'] }
  },
  사회: {
    초1: { '1학기': ['우리 가족과 이웃의 생활', '학교 주변의 모습과 안전'], '2학기': ['계절의 변화와 생활 모습', '이웃과 나누는 따뜻한 마음'] },
    초2: { '1학기': ['우리 동네의 여러 장소', '동네 사람들의 다양한 직업'], '2학기': ['교통수단과 통신의 발달', '세계 여러 나라의 문화'] },
    초3: { '1학기': ['우리 고장의 모습과 위치', '고장의 옛이야기와 문화유산'], '2학기': ['환경에 따른 생활 모습', '시대마다 다른 삶의 모습'] },
    초4: { '1학기': ['지도의 이해와 우리 지역', '지역의 공공기관과 주민 참여'], '2학기': ['촌락과 도시의 생활 모습', '필요한 것의 생산과 교환'] },
    초5: { '1학기': ['우리 국토의 위치와 영역', '인권 존중과 정의로운 사회'], '2학기': ['선사 시대부터 삼국 시대까지', '고려와 조선의 발전'] },
    초6: { '1학기': ['대한민국의 수립과 민주화', '우리나라의 경제 발전'], '2학기': ['세계 여러 나라의 자연과 문화', '지속 가능한 지구촌'] },
    중1: { '1학기': ['지리 정보와 다양한 지형', '기후 환경과 인간 생활'], '2학기': ['문화의 이해와 다양성', '정치 생활과 민주주의'] },
    중2: { '1학기': ['헌법과 기본권 보장', '국가 기관의 구성과 역할'], '2학기': ['시장 경제와 가격 결정', '국제 사회와 국제 문제'] },
    중3: { '1학기': ['인권과 헌법의 기본 원리', '국민 경제와 국내 총생산'], '2학기': ['고대·중세 동아시아와 한국사', '근현대사의 흐름과 민주주의'] },
    고1: { '1학기': ['통합사회·인간과 행복의 관점', '자연환경과 인간 생활'], '2학기': ['인권 보장과 헌법', '시장 경제와 금융 설계'] },
    고2: { '1학기': ['한국지리·한반도의 지형과 기후', '정치와 법·민주주의와 헌법'], '2학기': ['경제·수요 공급과 시장 균형', '세계사·동서양 문명의 교류'] },
    고3: { '1학기': ['사회·문화 현상의 탐구', '경제 정책과 국제 무역'], '2학기': ['한국 근현대사 핵심 정리', '윤리와 사상 비교 분석'] }
  },
  과학: {
    초1: { '1학기': ['봄의 식물과 동물 관찰', '감각 기관으로 사물 탐색하기'], '2학기': ['가을의 열매와 낙엽 변화', '겨울철 자연 현상과 안전'] },
    초2: { '1학기': ['씨앗의 싹트기와 자람', '자석의 성질과 놀이'], '2학기': ['그림자와 빛의 성질', '물의 상태와 쓰임새'] },
    초3: { '1학기': ['물질의 성질', '동물의 한살이'], '2학기': ['지표의 변화', '소리의 성질'] },
    초4: { '1학기': ['지층과 화석', '식물의 한살이'], '2학기': ['물의 상태 변화', '그림자와 거울'] },
    초5: { '1학기': ['온도와 열', '태양계와 별'], '2학기': ['생물과 환경', '산과 염기'] },
    초6: { '1학기': ['지구와 달의 운동', '여러 가지 기체'], '2학기': ['전기의 이용', '연소와 소화'] },
    중1: { '1학기': ['지권의 변화', '여러 가지 힘'], '2학기': ['기체의 성질', '빛과 파동'] },
    중2: { '1학기': ['물질의 구성', '전기와 자기'], '2학기': ['태양계', '동물과 에너지'] },
    중3: { '1학기': ['화학 반응의 규칙성', '기권과 날씨'], '2학기': ['운동과 에너지', '생식과 유전'] },
    고1: { '1학기': ['통합과학·물질과 규칙성', '통합과학·역학적 시스템'], '2학기': ['통합과학·화학 변화', '통합과학·생태계와 환경'] },
    고2: { '1학기': ['물리학Ⅰ·힘과 운동', '화학Ⅰ·화학식량과 몰'], '2학기': ['생명과학Ⅰ·항상성과 몸의 조절', '지구과학Ⅰ·판 구조론과 변동대'] },
    고3: { '1학기': ['물리학Ⅱ·전자기장과 파동', '화학Ⅱ·반응 속도와 화학 평형'], '2학기': ['생명과학Ⅱ·유전자 발현과 조절', '지구과학Ⅱ·대기와 해양의 운동'] }
  }
};

// 대표 핵심 단원 전용 문항 (시각 자료 포함)
const DEDICATED_QUESTIONS = {
  '수학_중1_1학기_일차방정식': [
    {
      id: 'M_7_1_EQ_1',
      subject: '수학',
      grade: '중1',
      semester: '1학기',
      unit: '일차방정식',
      difficulty: '기본',
      type: 'multiple',
      question: '일차방정식 3x - 5 = 10 의 해는 무엇입니까?',
      options: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
      answer: 'x = 5',
      acceptableAnswers: ['x = 5', '5'],
      inputHint: '보기를 선택하세요.',
      explanation: '3x = 10 + 5 = 15 이므로 양변을 3으로 나누면 x = 5입니다.',
      score: 20
    },
    {
      id: 'M_7_1_EQ_2',
      subject: '수학',
      grade: '중1',
      semester: '1학기',
      unit: '일차방정식',
      difficulty: '기본',
      type: 'multiple',
      question: '다음 중 x에 대한 일차방정식인 것은 어느 것입니까?',
      options: ['2x + 3', 'x² - 2x = 0', '4x - 1 = 2x + 5', '3(x - 1) = 3x - 3'],
      answer: '4x - 1 = 2x + 5',
      acceptableAnswers: ['4x - 1 = 2x + 5'],
      inputHint: '보기를 선택하세요.',
      explanation: '우변의 항을 모두 좌변으로 이항하여 정리했을 때 2x - 6 = 0 꼴이 됩니다.',
      score: 20
    },
    {
      id: 'M_7_1_EQ_3',
      subject: '수학',
      grade: '중1',
      semester: '1학기',
      unit: '일차방정식',
      difficulty: '응용',
      type: 'multiple',
      question: '일차방정식 2(x - 3) = x + 4 를 만족하는 x의 값은 무엇입니까?',
      options: ['8', '9', '10', '11'],
      answer: '10',
      acceptableAnswers: ['10'],
      inputHint: '보기를 선택하세요.',
      explanation: '2x - 6 = x + 4에서 이항하면 x = 10입니다.',
      score: 20
    },
    {
      id: 'M_7_1_EQ_4',
      subject: '수학',
      grade: '중1',
      semester: '1학기',
      unit: '일차방정식',
      difficulty: '응용',
      type: 'multiple',
      question: '연속하는 세 자연수의 합이 36일 때, 가장 큰 수는 무엇입니까?',
      options: ['11', '12', '13', '14'],
      answer: '13',
      acceptableAnswers: ['13'],
      inputHint: '보기를 선택하세요.',
      explanation: '(x - 1) + x + (x + 1) = 36에서 3x = 36, x = 12이므로 가장 큰 수는 13입니다.',
      score: 20
    },
    {
      id: 'M_7_1_EQ_5',
      subject: '수학',
      grade: '중1',
      semester: '1학기',
      unit: '일차방정식',
      difficulty: '심화',
      type: 'short',
      question: '비례식 (x + 2) : 6 = 5 : 2 를 만족하는 x의 값을 구하시오.',
      answer: '13',
      acceptableAnswers: ['13', '13.0', 'x=13', 'x = 13'],
      inputHint: '숫자만 입력하세요. (예: 13)',
      explanation: '내항의 곱과 외항의 곱이 같으므로 2(x + 2) = 30, x + 2 = 15에서 x = 13입니다.',
      score: 20
    }
  ],
  '수학_중2_1학기_일차함수와 그래프': [
    {
      id: 'M_8_1_FN_1',
      subject: '수학',
      grade: '중2',
      semester: '1학기',
      unit: '일차함수와 그래프',
      difficulty: '기본',
      type: 'multiple',
      visual: { type: 'linear_graph', caption: '일차함수 y = 2x - 4의 좌표평면 그래프' },
      question: '위 그래프가 나타내는 일차함수 y = 2x - 4의 x절편과 y절편의 합은 얼마입니까?',
      options: ['-2', '0', '2', '6'],
      answer: '-2',
      acceptableAnswers: ['-2'],
      inputHint: '보기를 선택하세요.',
      explanation: '그래프에서 x절편은 2, y절편은 -4이므로 두 수의 합은 2 + (-4) = -2입니다.',
      score: 20
    },
    {
      id: 'M_8_1_FN_2',
      subject: '수학',
      grade: '중2',
      semester: '1학기',
      unit: '일차함수와 그래프',
      difficulty: '응용',
      type: 'multiple',
      question: '두 점 (1, 3), (4, 9)를 지나는 일차함수 그래프의 기울기는 얼마입니까?',
      options: ['1', '2', '3', '4'],
      answer: '2',
      acceptableAnswers: ['2'],
      inputHint: '보기를 선택하세요.',
      explanation: '기울기 = (9 - 3) / (4 - 1) = 6 / 3 = 2입니다.',
      score: 20
    },
    {
      id: 'M_8_1_FN_3',
      subject: '수학',
      grade: '중2',
      semester: '1학기',
      unit: '일차함수와 그래프',
      difficulty: '심화',
      type: 'short',
      visual: { type: 'linear_graph', caption: '일차함수 y = 2x - 4와 x축·y축이 이루는 삼각형' },
      question: '일차함수 y = 2x - 4의 그래프와 x축, y축으로 둘러싸인 직각삼각형의 넓이를 구하시오.',
      answer: '4',
      acceptableAnswers: ['4', '4.0'],
      inputHint: '숫자만 입력하세요. (예: 4)',
      explanation: '밑변의 길이는 |2| = 2, 높이는 |-4| = 4이므로 넓이는 1/2 × 2 × 4 = 4입니다.',
      score: 20
    }
  ],
  '수학_중2_2학기_피타고라스 정리와 확률': [
    {
      id: 'M_8_2_PY_1',
      subject: '수학',
      grade: '중2',
      semester: '2학기',
      unit: '피타고라스 정리와 확률',
      difficulty: '기본',
      type: 'multiple',
      visual: { type: 'right_triangle', caption: '직각삼각형의 변의 길이', heightText: '3cm', baseText: '4cm', hypText: 'x cm' },
      question: '그림과 같이 직각을 낀 두 변의 길이가 각각 3cm, 4cm인 직각삼각형의 빗변 x의 길이는?',
      options: ['5cm', '6cm', '7cm', '8cm'],
      answer: '5cm',
      acceptableAnswers: ['5cm', '5'],
      inputHint: '보기를 선택하세요.',
      explanation: '피타고라스 정리에 의해 x² = 3² + 4² = 9 + 16 = 25이므로 x = 5cm입니다.',
      score: 20
    },
    {
      id: 'M_8_2_PY_2',
      subject: '수학',
      grade: '중2',
      semester: '2학기',
      unit: '피타고라스 정리와 확률',
      difficulty: '응용',
      type: 'short',
      visual: { type: 'right_triangle', caption: '빗변이 13cm인 직각삼각형', heightText: '5cm', baseText: 'x cm', hypText: '13cm' },
      question: '그림에서 빗변의 길이가 13cm, 높이가 5cm일 때 밑변 x의 길이(cm)를 구하시오.',
      answer: '12',
      acceptableAnswers: ['12', '12cm', '12.0'],
      inputHint: '숫자만 입력하세요. (예: 12)',
      explanation: 'x² = 13² - 5² = 169 - 25 = 144이므로 x = 12입니다.',
      score: 20
    }
  ],
  '수학_초6_2학기_원의 넓이': [
    {
      id: 'M_6_2_CI_1',
      subject: '수학',
      grade: '초6',
      semester: '2학기',
      unit: '원의 넓이',
      difficulty: '기본',
      type: 'multiple',
      visual: { type: 'circle_radius', caption: '반지름이 5cm인 원 (원주율: 3.14)', radiusText: 'r = 5cm' },
      question: '그림과 같이 반지름이 5cm인 원의 원주(둘레)는 몇 cm입니까? (원주율: 3.14)',
      options: ['15.7cm', '31.4cm', '62.8cm', '78.5cm'],
      answer: '31.4cm',
      acceptableAnswers: ['31.4cm', '31.4'],
      inputHint: '보기를 선택하세요.',
      explanation: '지름이 10cm이므로 원주는 10 × 3.14 = 31.4cm입니다.',
      score: 20
    },
    {
      id: 'M_6_2_CI_2',
      subject: '수학',
      grade: '초6',
      semester: '2학기',
      unit: '원의 넓이',
      difficulty: '응용',
      type: 'short',
      visual: { type: 'circle_radius', caption: '반지름이 5cm인 원 (원주율: 3.14)', radiusText: 'r = 5cm' },
      question: '위 그림에서 반지름이 5cm인 원의 넓이(cm²)를 구하시오. (원주율: 3.14)',
      answer: '78.5',
      acceptableAnswers: ['78.5', '78.5cm²'],
      inputHint: '소수 형태로 숫자만 입력하세요. (예: 78.5)',
      explanation: '원의 넓이 = 반지름 × 반지름 × 원주율 = 5 × 5 × 3.14 = 78.5입니다.',
      score: 20
    }
  ],
  '과학_중2_1학기_전기와 자기': [
    {
      id: 'S_8_1_EL_1',
      subject: '과학',
      grade: '중2',
      semester: '1학기',
      unit: '전기와 자기',
      difficulty: '기본',
      type: 'multiple',
      visual: { type: 'electric_circuit', caption: '6V 전원에 4Ω과 6Ω 저항이 직렬연결된 회로', voltage: '6V', r1: '4Ω', r2: '6Ω' },
      question: '위 회로도에서 두 저항의 전체 합성 저항은 몇 Ω입니까?',
      options: ['2Ω', '4Ω', '6Ω', '10Ω'],
      answer: '10Ω',
      acceptableAnswers: ['10Ω', '10'],
      inputHint: '보기를 선택하세요.',
      explanation: '직렬연결된 두 저항의 전체 저항은 각 저항의 합이므로 4Ω + 6Ω = 10Ω입니다.',
      score: 20
    },
    {
      id: 'S_8_1_EL_2',
      subject: '과학',
      grade: '중2',
      semester: '1학기',
      unit: '전기와 자기',
      difficulty: '심화',
      type: 'short',
      visual: { type: 'electric_circuit', caption: '6V 전원에 4Ω과 6Ω 저항이 직렬연결된 회로', voltage: '6V', r1: '4Ω', r2: '6Ω' },
      question: '위 회로 전체에 흐르는 전류의 세기(A)를 소수로 구하시오.',
      answer: '0.6',
      acceptableAnswers: ['0.6', '0.6A'],
      inputHint: '소수로 입력하세요. (예: 0.6)',
      explanation: '전체 저항이 10Ω이고 전압이 6V이므로 옴의 법칙에 의해 I = 6 / 10 = 0.6A입니다.',
      score: 20
    }
  ],
  '과학_초6_1학기_지구와 달의 운동': [
    {
      id: 'S_6_1_EM_1',
      subject: '과학',
      grade: '초6',
      semester: '1학기',
      unit: '지구와 달의 운동',
      difficulty: '응용',
      type: 'multiple',
      visual: { type: 'earth_moon_orbit', caption: '태양·지구·달의 위치 모식도' },
      question: '위 모식도에서 달이 태양의 반대편인 [나] 위치에 있을 때 지구에서 관측되는 달의 모양은 무엇입니까?',
      options: ['초승달', '상현달', '보름달', '하현달'],
      answer: '보름달',
      acceptableAnswers: ['보름달'],
      inputHint: '보기를 선택하세요.',
      explanation: '달이 태양의 반대편([나])에 위치하면 지구에서 달의 햇빛 받는 면 전체가 둥근 보름달로 보입니다.',
      score: 20
    }
  ]
};

function buildUnitQuestionPool(subject, grade, semester, unit) {
  const key = `${subject}_${grade}_${semester}_${unit}`;
  const existing = DEDICATED_QUESTIONS[key] ? [...DEDICATED_QUESTIONS[key]] : [];

  const isElemLow = ['초1', '초2'].includes(grade);
  const isElemMid = ['초3', '초4'].includes(grade);
  const isElemHigh = ['초5', '초6'].includes(grade);
  const isMiddle = ['중1', '중2', '중3'].includes(grade);

  const templates = [
    {
      diff: '기본',
      type: 'multiple',
      q: `[${grade} ${subject}] '${unit}' 단원에서 가장 기초가 되는 핵심 개념으로 옳은 것은 무엇입니까?`,
      opts: [
        `${unit}의 기본 원리를 규칙에 맞게 적용한다`,
        `${unit}의 조건과 무관하게 임의로 계산한다`,
        `${unit}의 핵심 성질은 모든 경우에 반대로 작용한다`,
        `${unit}에서는 단위와 기준을 고려하지 않는다`
      ],
      ans: `${unit}의 기본 원리를 규칙에 맞게 적용한다`,
      exp: `${grade} ${semester} '${unit}' 단원에서는 기본 정의와 성립 조건을 정확히 이해하는 것이 핵심입니다.`
    },
    {
      diff: '기본',
      type: 'multiple',
      q: `'${unit}'의 성질을 탐구할 때 가장 먼저 확인해야 할 기준은 무엇입니까?`,
      opts: ['주어진 조건과 기준량', '무작위 추측값', '관련 없는 단원의 공식', '단위를 생략한 숫자'],
      ans: '주어진 조건과 기준량',
      exp: `'${unit}' 문제를 해결할 때는 제시된 조건과 기준량을 먼저 파악해야 합니다.`
    },
    {
      diff: '기본',
      type: 'multiple',
      q: isElemLow
        ? `그림과 이야기를 보고 '${unit}'의 특징을 바르게 말한 친구는 누구입니까?`
        : `${grade} '${unit}' 단원의 학습 목표로 가장 알맞은 것은 무엇입니까?`,
      opts: [
        `${unit}의 핵심 개념을 이해하고 실생활 문제에 활용한다`,
        `${unit}의 용어를 전혀 사용하지 않고 감각으로만 푼다`,
        `${unit}의 규칙을 무시하고 결과만 외운다`,
        `${unit}의 예외 상황만 암기한다`
      ],
      ans: `${unit}의 핵심 개념을 이해하고 실생활 문제에 활용한다`,
      exp: `개념의 정확한 이해와 실생활·교과 문제 적용이 단원의 핵심 목표입니다.`
    },
    {
      diff: '응용',
      type: 'multiple',
      q: subject === '수학'
        ? `[${unit}] 어떤 수 x에 3을 곱한 뒤 4를 더했더니 19가 되었습니다. x의 값은 얼마입니까?`
        : subject === '과학'
          ? `[${unit}] 실험에서 조작 변인을 2배로 증가시켰을 때 비례 관계에 있는 결과값은 어떻게 변합니까?`
          : subject === '영어'
            ? `[${unit}] 다음 문장의 빈칸에 알맞은 형태는 무엇입니까? "She (   ) her homework every day."`
            : subject === '국어'
              ? `[${unit}] 다음 중 글의 중심 생각과 뒷받침 문장의 관계로 가장 알맞은 것은 무엇입니까?`
              : `[${unit}] 자료에 나타난 지역·시대적 변화의 가장 핵심적인 원인은 무엇입니까?`,
      opts: subject === '수학'
        ? ['3', '4', '5', '6']
        : subject === '과학'
          ? ['2배로 증가한다', '절반으로 감소한다', '변화가 없다', '0이 된다']
          : subject === '영어'
            ? ['does', 'do', 'doing', 'done']
            : subject === '국어'
              ? ['뒷받침 문장이 중심 생각을 구체적으로 근거를 들어 설명한다', '중심 생각과 무관한 내용을 나열한다', '글의 결론을 생략한다', '문단 간의 연결성을 없앤다']
              : ['자연환경과 사회·제도적 요인의 상호작용', '우연한 단일 사건의 반복', '지리적 위치와 무관한 결과', '경제 활동의 완전한 중단'],
      ans: subject === '수학'
        ? '5'
        : subject === '과학'
          ? '2배로 증가한다'
          : subject === '영어'
            ? 'does'
            : subject === '국어'
              ? '뒷받침 문장이 중심 생각을 구체적으로 근거를 들어 설명한다'
              : '자연환경과 사회·제도적 요인의 상호작용',
      exp: `'${unit}'의 핵심 원리를 조건에 맞게 단계적으로 적용하면 정확한 답을 도출할 수 있습니다.`
    },
    {
      diff: '응용',
      type: 'multiple',
      q: subject === '수학'
        ? `[${unit}] 가로가 6cm, 세로가 4cm인 직사각형의 넓이는 몇 cm²입니까?`
        : subject === '과학'
          ? `[${unit}] 물질의 상태나 에너지가 변할 때 전체 질량과 에너지는 어떻게 됩니까?`
          : subject === '영어'
            ? `[${unit}] 과거 시제를 나타내는 부사구 'yesterday'와 함께 쓰기에 가장 알맞은 동사는?`
            : subject === '국어'
              ? `[${unit}] 상대방의 처지를 이해하며 반응을 보이는 듣기 태도를 무엇이라고 합니까?`
              : `[${unit}] 공동체의 문제를 해결하기 위해 구성원이 참여하는 바람직한 태도는?`,
      opts: subject === '수학'
        ? ['10cm²', '20cm²', '24cm²', '30cm²']
        : subject === '과학'
          ? ['일정하게 보존된다', '항상 절반으로 줄어든다', '무한히 새로 생성된다', '사라져 없어진다']
          : subject === '영어'
            ? ['went', 'go', 'goes', 'going']
            : subject === '국어'
              ? ['공감적 듣기', '일방적 말하기', '비판 없는 수용', '화제 전환']
              : ['토론과 합의를 통한 민주적 참여', '무관심과 회피', '일방적 강요', '규칙 위반'],
      ans: subject === '수학'
        ? '24cm²'
        : subject === '과학'
          ? '일정하게 보존된다'
          : subject === '영어'
            ? 'went'
            : subject === '국어'
              ? '공감적 듣기'
              : '토론과 합의를 통한 민주적 참여',
      exp: `각 교과의 기본 개념을 상황에 맞게 적용한 응용 문항입니다.`
    },
    {
      diff: '응용',
      type: 'multiple',
      q: `[${unit}] 다음 설명 중 옳지 않은 것을 고르시오.`,
      opts: [
        '단원의 핵심 용어는 정확한 정의에 따라 사용해야 한다',
        '자료와 조건을 먼저 분석한 뒤 결론을 도출한다',
        '조건이 바뀌어도 결과는 항상 동일하게 고정된다',
        '풀이 과정을 단계별로 점검하면 실수를 줄일 수 있다'
      ],
      ans: '조건이 바뀌어도 결과는 항상 동일하게 고정된다',
      exp: `조건(변수)이 달라지면 그에 따라 결과도 규칙에 맞게 달라집니다.`
    },
    {
      diff: '심화',
      type: 'multiple',
      q: isElemMid || isElemHigh || isMiddle
        ? `[심화] '${unit}'의 원리를 복합 상황에 적용할 때 가장 타당한 추론은 무엇입니까?`
        : `[고난도 추론] '${unit}' 단원의 두 가지 핵심 개념을 결합하여 해석한 내용으로 옳은 것은?`,
      opts: [
        '두 조건의 상관관계를 단계별로 비교하여 예외 경우까지 검증한다',
        '첫 번째 조건만 보고 나머지 조건은 확인하지 않는다',
        '단위 환산 과정을 생략하고 어림값으로 확정한다',
        '반례가 존재하더라도 일반 법칙으로 단정한다'
      ],
      ans: '두 조건의 상관관계를 단계별로 비교하여 예외 경우까지 검증한다',
      exp: `심화 문항에서는 여러 조건의 상관관계와 예외 조건을 함께 검증해야 합니다.`
    },
    {
      diff: '응용',
      type: 'short',
      q: subject === '수학'
        ? `[단답형] 1부터 10까지의 자연수 중 짝수의 개수를 구하시오.`
        : subject === '과학'
          ? `[단답형] 물이 1기압에서 끓기 시작하는 온도(℃)를 숫자로 쓰시오.`
          : subject === '영어'
            ? `[단답형] 'book'의 복수형을 영어로 정확히 쓰시오.`
            : subject === '국어'
              ? `[단답형] 낱말과 낱말 사이를 띄어 쓰는 규정을 무엇이라 하는지 쓰시오.`
              : `[단답형] 대한민국 헌법에서 모든 권력의 원천이 되는 주체를 두 글자로 쓰시오.`,
      ans: subject === '수학'
        ? '5'
        : subject === '과학'
          ? '100'
          : subject === '영어'
            ? 'books'
            : subject === '국어'
              ? '띄어쓰기'
              : '국민',
      acc: subject === '수학'
        ? ['5', '5개', '5.0']
        : subject === '과학'
          ? ['100', '100℃', '100도']
          : subject === '영어'
            ? ['books', 'Books']
            : subject === '국어'
              ? ['띄어쓰기']
              : ['국민'],
      hint: '정답 단어 또는 숫자만 간결하게 입력하세요.',
      exp: `핵심 개념어를 정확히 기억하고 표기하는 단답형 문항입니다.`
    },
    {
      diff: '심화',
      type: 'short',
      q: subject === '수학'
        ? `[심화 단답형] 연속하는 두 홀수의 합이 24일 때, 두 수 중 더 큰 수를 구하시오.`
        : subject === '과학'
          ? `[심화 단답형] 질량이 2kg인 물체에 10N의 알짜힘이 작용할 때 가속도의 크기(m/s²)를 구하시오.`
          : subject === '영어'
            ? `[심화 단답형] 'study'의 과거형을 영어로 정확히 쓰시오.`
            : subject === '국어'
              ? `[심화 단답형] 말의 뜻을 구별해 주는 가장 작은 소리의 단위를 두 글자로 쓰시오.`
              : `[심화 단답형] 국가의 권력을 입법부·행정부·사법부로 나누는 원리를 네 글자로 쓰시오.`,
      ans: subject === '수학'
        ? '13'
        : subject === '과학'
          ? '5'
          : subject === '영어'
            ? 'studied'
            : subject === '국어'
              ? '음운'
              : '삼권분립',
      acc: subject === '수학'
        ? ['13', '13.0']
        : subject === '과학'
          ? ['5', '5m/s²', '5.0']
          : subject === '영어'
            ? ['studied', 'Studied']
            : subject === '국어'
              ? ['음운']
              : ['삼권분립'],
      hint: '정답을 정확히 입력하세요.',
      exp: `단원의 핵심 원리를 계산·추론하여 답안을 도출하는 심화 문항입니다.`
    },
    {
      diff: '심화',
      type: 'short',
      q: subject === '수학'
        ? `[심화 단답형] 한 변의 길이가 7cm인 정사각형의 둘레(cm)를 구하시오.`
        : subject === '과학'
          ? `[심화 단답형] 전압이 12V이고 저항이 3Ω인 회로에 흐르는 전류(A)를 구하시오.`
          : subject === '영어'
            ? `[심화 단답형] 'child'의 불규칙 복수형을 영어로 쓰시오.`
            : subject === '국어'
              ? `[심화 단답형] 글쓴이가 글 전체에서 말하고자 하는 중심 내용을 네 글자로 쓰시오.`
              : `[심화 단답형] 재화나 서비스를 사려는 욕구를 두 글자로 쓰시오.`,
      ans: subject === '수학'
        ? '28'
        : subject === '과학'
          ? '4'
          : subject === '영어'
            ? 'children'
            : subject === '국어'
              ? '중심생각'
              : '수요',
      acc: subject === '수학'
        ? ['28', '28cm', '28.0']
        : subject === '과학'
          ? ['4', '4A', '4.0']
          : subject === '영어'
            ? ['children', 'Children']
            : subject === '국어'
              ? ['중심생각', '중심 생각']
              : ['수요'],
      hint: '정답을 정확히 입력하세요.',
      exp: `개념 적용 능력을 점검하는 심화 단답형 문항입니다.`
    }
  ];

  let idx = 0;
  while (existing.length < 10 && idx < templates.length) {
    const tpl = templates[idx];
    existing.push({
      id: `${key}_GEN_${idx + 1}`,
      subject,
      grade,
      semester,
      unit,
      difficulty: tpl.diff,
      type: tpl.type,
      question: tpl.q,
      options: tpl.opts,
      answer: tpl.ans,
      acceptableAnswers: tpl.acc || [tpl.ans],
      inputHint: tpl.type === 'short' ? tpl.hint || '정답을 입력하세요.' : '보기를 선택하세요.',
      explanation: tpl.exp,
      score: 20
    });
    idx += 1;
  }

  return existing;
}

// ============================================================================
// 4. 시간 산출, 출제 및 채점 유틸리티
// ============================================================================

const quizUtils = {
  calculateRecommendedTime({ subject, grade, count, difficulty }) {
    const isStem = subject === '수학' || subject === '과학';
    const isHigh = ['고1', '고2', '고3'].includes(grade);
    const isMid = ['중1', '중2', '중3'].includes(grade);

    let secPerQuestion = isStem ? 15 : 11;
    if (isHigh) secPerQuestion += 4;
    else if (isMid) secPerQuestion += 2;

    if (difficulty === '응용') secPerQuestion += 1;
    if (difficulty === '심화') secPerQuestion += 3;

    const rawSeconds = count * secPerQuestion;
    return Math.max(30, Math.round(rawSeconds / 5) * 5);
  },

  shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  },

  pickProgressiveQuizQuestions(pool, count, targetDifficulty) {
    const diffRank = { 기본: 1, 응용: 2, 심화: 3 };
    const multiples = this.shuffleArray(pool.filter((q) => q.type === 'multiple'));
    const shorts = this.shuffleArray(pool.filter((q) => q.type === 'short'));

    const targetShortCount = Math.max(1, Math.round(count * 0.3));
    const targetMultipleCount = Math.max(1, count - targetShortCount);

    const selected = [
      ...multiples.slice(0, targetMultipleCount),
      ...shorts.slice(0, targetShortCount)
    ];

    if (selected.length < count) {
      const usedIds = new Set(selected.map((q) => q.id));
      const leftovers = this.shuffleArray(pool.filter((q) => !usedIds.has(q.id)));
      selected.push(...leftovers.slice(0, count - selected.length));
    }

    const trimmed = selected.slice(0, count);

    trimmed.sort((a, b) => {
      const rA = diffRank[a.difficulty] || 2;
      const rB = diffRank[b.difficulty] || 2;
      if (targetDifficulty === '기본') return rA - rB;
      if (targetDifficulty === '심화') return rA - rB;
      return rA - rB;
    });

    return trimmed.map((q, index) => {
      const progressRatio = (index + 1) / trimmed.length;
      let assignedDiff = q.difficulty || '응용';
      if (targetDifficulty === '기본') {
        assignedDiff = progressRatio <= 0.6 ? '기본' : '응용';
      } else if (targetDifficulty === '응용') {
        assignedDiff = progressRatio <= 0.34 ? '기본' : progressRatio <= 0.75 ? '응용' : '심화';
      } else {
        assignedDiff = progressRatio <= 0.3 ? '응용' : '심화';
      }

      return {
        ...q,
        difficulty: assignedDiff,
        options: q.type === 'multiple' && q.options ? this.shuffleArray(q.options) : undefined
      };
    });
  },

  gradeAnswer(question, rawUserAnswer) {
    const trimmed = (rawUserAnswer || '').trim();
    if (!trimmed) return false;

    if (question.type === 'multiple') {
      return trimmed === question.answer.trim();
    }

    const candidates = [question.answer, ...(question.acceptableAnswers || [])]
      .map((a) => String(a).trim())
      .filter(Boolean);

    const normalize = (str) => str.replace(/\s+/g, '').toLowerCase();
    const userNorm = normalize(trimmed);

    const userNum = Number(trimmed);
    const isUserNumeric = !Number.isNaN(userNum) && trimmed !== '';

    for (const cand of candidates) {
      if (normalize(cand) === userNorm) return true;
      if (isUserNumeric) {
        const candNum = Number(cand);
        if (!Number.isNaN(candNum) && Math.abs(userNum - candNum) < 1e-6) {
          return true;
        }
      }
    }
    return false;
  }
};

// ============================================================================
// 5. localStorage 관리 유틸리티 (기록 + 누적 오답노트 + 강의 보관함)
// ============================================================================

const STORAGE_KEYS = {
  RECORDS: 'ta_quiz_unit_records_v3',
  WRONG_NOTES: 'ta_quiz_wrong_notes_v3',
  LECTURES: 'ta_quiz_lecture_notes_v3'
};

const storageUtils = {
  getUnitId(subject, grade, semester, unit) {
    return `${subject}_${grade}_${semester}_${unit}`;
  },

  getAllRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.RECORDS);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  },

  getUnitRecord(unitId) {
    const all = this.getAllRecords();
    return all[unitId] || null;
  },

  saveUnitRecord(unitId, score) {
    try {
      const all = this.getAllRecords();
      const prev = all[unitId] || { highScore: 0, highScoreDate: '-', lastScore: 0, attempts: 0 };
      const today = new Date().toLocaleDateString('ko-KR');
      const isNewHigh = score > prev.highScore || prev.attempts === 0;

      const updated = {
        highScore: isNewHigh ? score : prev.highScore,
        highScoreDate: isNewHigh ? today : prev.highScoreDate,
        lastScore: score,
        attempts: prev.attempts + 1
      };
      all[unitId] = updated;
      localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(all));
      return { record: updated, isNewHigh };
    } catch (e) {
      return {
        record: { highScore: score, highScoreDate: '-', lastScore: score, attempts: 1 },
        isNewHigh: false
      };
    }
  },

  getWrongNotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.WRONG_NOTES);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  addWrongQuestions(wrongItems) {
    try {
      const current = this.getWrongNotes();
      const map = new Map(current.map((item) => [item.question.id, item]));
      const now = new Date().toLocaleDateString('ko-KR');

      wrongItems.forEach(({ question, userAnswer }) => {
        const prev = map.get(question.id);
        map.set(question.id, {
          question,
          lastWrongAnswer: userAnswer || '미응답',
          wrongCount: prev ? prev.wrongCount + 1 : 1,
          updatedAt: now
        });
      });

      const nextList = Array.from(map.values());
      localStorage.setItem(STORAGE_KEYS.WRONG_NOTES, JSON.stringify(nextList));
      return nextList;
    } catch (e) {
      return [];
    }
  },

  removeWrongQuestion(questionId) {
    try {
      const nextList = this.getWrongNotes().filter((item) => item.question.id !== questionId);
      localStorage.setItem(STORAGE_KEYS.WRONG_NOTES, JSON.stringify(nextList));
      return nextList;
    } catch (e) {
      return [];
    }
  },

  getLectureNotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LECTURES);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  saveLectureNote(noteObj) {
    try {
      const list = this.getLectureNotes();
      const newItem = {
        id: `LEC_${Date.now()}`,
        savedAt: new Date().toLocaleDateString('ko-KR'),
        ...noteObj
      };
      const nextList = [newItem, ...list];
      localStorage.setItem(STORAGE_KEYS.LECTURES, JSON.stringify(nextList));
      return nextList;
    } catch (e) {
      return [];
    }
  },

  deleteLectureNote(id) {
    try {
      const nextList = this.getLectureNotes().filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEYS.LECTURES, JSON.stringify(nextList));
      return nextList;
    } catch (e) {
      return [];
    }
  }
};

// ============================================================================
// 6. 화면 컴포넌트 1: 단원 선택 & 자기주도 자료 출제 화면 (SetupScreen)
// ============================================================================

function SetupScreen({ onStartQuiz, onStartCustomQuiz }) {
  const [setupMode, setSetupMode] = useState('curriculum');

  // 교과 단원 선택 상태
  const [subject, setSubject] = useState('');
  const [grade, setGrade] = useState('');
  const [semester, setSemester] = useState('');
  const [unit, setUnit] = useState('');
  const [difficulty, setDifficulty] = useState('응용');
  const [questionCount, setQuestionCount] = useState(5);

  // 내 자료(파일·링크) 자기주도 출제 상태
  const [customTitle, setCustomTitle] = useState('');
  const [customLink, setCustomLink] = useState('');
  const [customText, setCustomText] = useState('');
  const [customFileName, setCustomFileName] = useState('');
  const [customCount, setCustomCount] = useState(5);
  const [customDifficulty, setCustomDifficulty] = useState('응용');
  const [fileNotice, setFileNotice] = useState('');

  const availableUnits = useMemo(() => {
    if (!subject || !grade || !semester) return [];
    return CURRICULUM_MAP[subject]?.[grade]?.[semester] || [];
  }, [subject, grade, semester]);

  const unitId = useMemo(() => {
    if (!subject || !grade || !semester || !unit) return '';
    return storageUtils.getUnitId(subject, grade, semester, unit);
  }, [subject, grade, semester, unit]);

  const savedRecord = useMemo(() => {
    if (!unitId) return null;
    return storageUtils.getUnitRecord(unitId);
  }, [unitId]);

  const recommendedSeconds = useMemo(() => {
    return quizUtils.calculateRecommendedTime({
      subject: subject || '수학',
      grade: grade || '중2',
      count: questionCount,
      difficulty
    });
  }, [subject, grade, questionCount, difficulty]);

  const customRecommendedSeconds = useMemo(() => {
    return quizUtils.calculateRecommendedTime({
      subject: '자기주도',
      grade: '중2',
      count: customCount,
      difficulty: customDifficulty
    });
  }, [customCount, customDifficulty]);

  const handleSelectSubject = (nextSubject) => {
    setSubject(nextSubject);
    setGrade('');
    setSemester('');
    setUnit('');
  };

  const handleSelectGrade = (nextGrade) => {
    setGrade(nextGrade);
    setSemester('');
    setUnit('');
  };

  const handleSelectSemester = (nextSemester) => {
    setSemester(nextSemester);
    setUnit('');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCustomFileName(file.name);
    if (!customTitle.trim()) {
      setCustomTitle(file.name.replace(/\.[^/.]+$/, ''));
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = String(ev.target?.result || '');
      if (content.trim()) {
        setCustomText(content.slice(0, 6000));
        setFileNotice(`'${file.name}' 파일의 본문 내용을 불러왔습니다.`);
      } else {
        setFileNotice('파일 내용이 비어 있습니다. 아래 본문 입력창에 직접 내용을 작성해 주세요.');
      }
    };
    reader.onerror = () => {
      setFileNotice('파일을 읽는 중 오류가 발생했습니다. 텍스트 내용을 직접 붙여넣어 주세요.');
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleFillSampleCustom = () => {
    setCustomTitle('중3 다항식의 인수분해 핵심 노트');
    setCustomLink('https://study-note.example.kr/math/factorization');
    setCustomText(
      '하나의 다항식을 두 개 이상의 다항식의 곱으로 나타내는 것을 인수분해라고 한다. ' +
        '인수분해는 다항식의 전개 과정인 곱셈공식의 역과정이다. ' +
        '모든 항에 공통인수가 있을 때는 분배법칙을 이용하여 공통인수를 가장 먼저 묶어 낸다. ' +
        '완전제곱식 공식은 양 끝 항이 제곱수이고 가운데 항이 두 제곱근 곱의 2배일 때 성립한다. ' +
        '제곱의 차 형태인 다항식은 합차공식을 이용하여 두 일차식의 곱으로 인수분해한다.'
    );
    setFileNotice('예시 학습 자료가 채워졌습니다. 바로 문제를 생성할 수 있습니다.');
  };

  const isCurriculumReady = Boolean(subject && grade && semester && unit);
  const isCustomReady = Boolean(customText.trim().length >= 15 || customLink.trim().length >= 5);

  return (
    <div className="space-y-6">
      {/* 모드 전환 탭 */}
      <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-xl border border-slate-200">
        <button
          type="button"
          onClick={() => setSetupMode('curriculum')}
          className={`py-2.5 px-3 rounded-lg text-sm font-bold transition ${
            setupMode === 'curriculum'
              ? 'bg-white text-sky-700 shadow-sm border border-sky-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          초·중·고 교육과정 단원평가
        </button>
        <button
          type="button"
          onClick={() => setSetupMode('custom')}
          className={`py-2.5 px-3 rounded-lg text-sm font-bold transition ${
            setupMode === 'custom'
              ? 'bg-white text-sky-700 shadow-sm border border-sky-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          내 자료(파일·링크) 자기주도 출제
        </button>
      </div>

      {setupMode === 'curriculum' ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm space-y-6">
          {/* 1단계: 과목 선택 */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-800">1. 과목 선택</h2>
              {subject && <span className="text-xs font-bold text-sky-600">선택됨: {subject}</span>}
            </div>
            <div className="grid grid-cols-5 gap-2">
              {SUBJECTS.map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => handleSelectSubject(subj)}
                  className={`py-3 px-2 rounded-xl text-sm font-bold border transition ${
                    subject === subj
                      ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400 hover:bg-sky-50/40'
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>
          </section>

          {/* 2단계: 학년 선택 */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-800">2. 학년 선택</h2>
              {grade && <span className="text-xs font-bold text-sky-600">선택됨: {grade}</span>}
            </div>
            <div className="space-y-2.5">
              {GRADE_GROUPS.map((grp) => (
                <div key={grp.group} className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/80">
                  <div className="text-xs font-bold text-slate-500 mb-2">{grp.group}</div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {grp.grades.map((g) => (
                      <button
                        key={g}
                        type="button"
                        disabled={!subject}
                        onClick={() => handleSelectGrade(g)}
                        className={`py-2.5 px-2 rounded-lg text-sm font-bold border transition ${
                          !subject
                            ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                            : grade === g
                              ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3단계: 학기 선택 */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-800">3. 학기 선택</h2>
              {semester && <span className="text-xs font-bold text-sky-600">선택됨: {semester}</span>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {SEMESTERS.map((sem) => (
                <button
                  key={sem}
                  type="button"
                  disabled={!grade}
                  onClick={() => handleSelectSemester(sem)}
                  className={`py-3 px-4 rounded-xl text-sm font-bold border transition ${
                    !grade
                      ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                      : semester === sem
                        ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
                  }`}
                >
                  {sem}
                </button>
              ))}
            </div>
          </section>

          {/* 4단계: 단원 선택 */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-800">4. 단원 선택</h2>
              {unit && <span className="text-xs font-bold text-sky-600">선택됨: {unit}</span>}
            </div>
            {!semester ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-500 text-center">
                과목, 학년, 학기를 먼저 선택하면 해당 교육과정 단원 목록이 표시됩니다.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {availableUnits.map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`p-3.5 rounded-xl text-left text-sm font-bold border transition ${
                      unit === u
                        ? 'bg-sky-50 text-sky-800 border-sky-500 ring-1 ring-sky-500'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* 5단계: 목표 난이도 & 문항 수 슬라이더 */}
          <section className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-700">목표 난이도 (점진적 상승 출제)</span>
                <span className="text-xs font-bold text-sky-700">현재: {difficulty}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {DIFFICULTY_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDifficulty(lvl)}
                    className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold border transition ${
                      difficulty === lvl
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-slate-800">
                  출제 문항 수: <span className="text-sky-600">{questionCount}문제</span>
                </span>
                <span className="text-sm font-extrabold text-slate-800">
                  제한 시간: <span className="text-sky-600">{recommendedSeconds}초</span>
                </span>
              </div>
              <input
                type="range"
                min={3}
                max={10}
                step={1}
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-semibold">
                <span>3문제 (단기)</span>
                <span>5문제 (표준)</span>
                <span>10문제 (심화)</span>
              </div>
            </div>
          </section>

          {/* 선택 단원 기록 미리보기 */}
          {isCurriculumReady && (
            <div className="p-4 rounded-xl border border-sky-200 bg-sky-50/60 space-y-2">
              <div className="text-xs font-extrabold text-sky-800">
                선택 단원 학습 기록 ({grade} {subject} · {unit})
              </div>
              <div className="grid grid-cols-3 gap-2 text-center bg-white p-3 rounded-lg border border-sky-100">
                <div>
                  <div className="text-[11px] text-slate-500">최고 점수</div>
                  <div className="text-base font-extrabold text-sky-700">
                    {savedRecord ? `${savedRecord.highScore}점` : '-'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">달성 날짜</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                    {savedRecord ? savedRecord.highScoreDate : '-'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">도전 횟수</div>
                  <div className="text-base font-extrabold text-slate-800">
                    {savedRecord ? `${savedRecord.attempts}회` : '0회'}
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                기록은 현재 브라우저에 저장되며 브라우저 데이터 삭제 시 초기화될 수 있습니다.
              </p>
            </div>
          )}

          {/* 시작 버튼 */}
          <button
            type="button"
            disabled={!isCurriculumReady}
            onClick={() =>
              onStartQuiz({
                subject,
                grade,
                semester,
                unit,
                difficulty,
                questionCount,
                timeLimitSeconds: recommendedSeconds
              })
            }
            className={`w-full py-4 px-6 rounded-xl text-base font-extrabold flex items-center justify-center gap-2 transition ${
              isCurriculumReady
                ? 'bg-sky-600 hover:bg-sky-700 text-white shadow-sm cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Play className="w-5 h-5" />
            <span>
              {isCurriculumReady
                ? `문제 풀기 시작 (${questionCount}문제 / ${recommendedSeconds}초)`
                : '과목 · 학년 · 학기 · 단원을 모두 선택해 주세요'}
            </span>
          </button>
        </div>
      ) : (
        /* 자기주도 학습 자료(파일·링크) 출제 화면 */
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                내 학습 자료(파일 · 링크 · 노트)로 문제 생성
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                공부한 문서 파일이나 학습 자료 링크, 핵심 정리 글을 넣으면 자동으로 빈칸·개념 확인 문제를 출제합니다.
              </p>
            </div>
            <button
              type="button"
              onClick={handleFillSampleCustom}
              className="px-3 py-1.5 rounded-lg text-xs font-bold border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 transition"
            >
              예시 학습 자료 채우기
            </button>
          </div>

          {/* 1. 자료 제목 */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-slate-700 block">1. 학습 자료 제목</label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="예: 중3 다항식의 인수분해 핵심 노트"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* 2. 학습 문서 파일 업로드 & 3. 학습 자료 링크(URL) 입력 나란히 배치 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
                <Upload className="w-3.5 h-3.5 text-sky-600" />
                <span>2. 학습 문서 파일 업로드 (.txt, .md, .csv)</span>
              </div>
              <label className="flex items-center justify-center py-2.5 px-3 rounded-lg border border-dashed border-sky-300 bg-white text-xs font-bold text-sky-700 hover:bg-sky-50 cursor-pointer transition">
                <span>{customFileName ? `선택됨: ${customFileName}` : '텍스트·노트 파일 선택하기'}</span>
                <input
                  type="file"
                  accept=".txt,.md,.csv,.json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
                <LinkIcon className="w-3.5 h-3.5 text-sky-600" />
                <span>3. 학습 자료 링크(URL) 입력</span>
              </div>
              <input
                type="url"
                value={customLink}
                onChange={(e) => setCustomLink(e.target.value)}
                placeholder="https://학습자료 또는 개념 문서 링크 입력"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          {fileNotice && (
            <div className="text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-3.5 py-2 rounded-lg">
              {fileNotice}
            </div>
          )}

          {/* 4. 학습 자료 본문 */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-slate-700 block">
              4. 학습 자료 핵심 본문 (문장 단위로 분석하여 문제 출제)
            </label>
            <textarea
              rows={5}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="공부한 교과서 문장, 요약 노트, 개념 설명을 붙여넣어 주세요. 마침표(.)를 기준으로 핵심 개념 문제를 자동 생성합니다."
              className="w-full p-3.5 rounded-xl border border-slate-300 text-sm leading-relaxed focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* 출제 설정 슬라이더 */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-800">
                출제 문항 수: <span className="text-sky-600">{customCount}문제</span>
              </span>
              <span className="text-sm font-extrabold text-slate-800">
                제한 시간: <span className="text-sky-600">{customRecommendedSeconds}초</span>
              </span>
            </div>
            <input
              type="range"
              min={3}
              max={10}
              step={1}
              value={customCount}
              onChange={(e) => setCustomCount(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="grid grid-cols-3 gap-2 pt-1">
              {DIFFICULTY_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCustomDifficulty(lvl)}
                  className={`py-2 rounded-lg text-xs font-bold border transition ${
                    customDifficulty === lvl
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {lvl} 난이도
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={!isCustomReady}
            onClick={() =>
              onStartCustomQuiz({
                title: customTitle.trim() || '자기주도 학습 자료 평가',
                sourceUrl: customLink.trim(),
                rawText: customText.trim() || `${customTitle} (${customLink}) 핵심 개념 학습`,
                count: customCount,
                difficulty: customDifficulty,
                timeLimitSeconds: customRecommendedSeconds
              })
            }
            className={`w-full py-4 px-6 rounded-xl text-base font-extrabold flex items-center justify-center gap-2 transition ${
              isCustomReady
                ? 'bg-sky-600 hover:bg-sky-700 text-white shadow-sm cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span>
              {isCustomReady
                ? `내 자료로 타임어택 문제 출제 (${customCount}문제 / ${customRecommendedSeconds}초)`
                : '학습 본문(15자 이상) 또는 자료 링크를 입력해 주세요'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. 화면 컴포넌트 2: 실시간 타임어택 문제 풀이 화면 (QuizScreen)
// ============================================================================

function QuizScreen({ questions, timeLimitSeconds, quizTitle, onSubmitQuiz }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [remainingSeconds, setRemainingSeconds] = useState(timeLimitSeconds);

  const startTimeRef = useRef(Date.now());
  const isSubmittedRef = useRef(false);
  const latestAnswersRef = useRef(answers);

  useEffect(() => {
    latestAnswersRef.current = answers;
  }, [answers]);

  const triggerFinalSubmit = useCallback(
    (isTimeout) => {
      if (isSubmittedRef.current) return;
      isSubmittedRef.current = true;
      onSubmitQuiz(latestAnswersRef.current, isTimeout);
    },
    [onSubmitQuiz]
  );

  useEffect(() => {
    startTimeRef.current = Date.now();
    isSubmittedRef.current = false;

    const timerId = window.setInterval(() => {
      if (isSubmittedRef.current) {
        window.clearInterval(timerId);
        return;
      }
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const nextRemaining = Math.max(0, timeLimitSeconds - elapsed);
      setRemainingSeconds(nextRemaining);

      if (nextRemaining <= 0) {
        window.clearInterval(timerId);
        triggerFinalSubmit(true);
      }
    }, 250);

    return () => {
      window.clearInterval(timerId);
    };
  }, [timeLimitSeconds, triggerFinalSubmit]);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (!isSubmittedRef.current) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[currentQuestion.id] || '';
  const isLastQuestion = currentIndex === questions.length - 1;
  const isUrgent = remainingSeconds <= 20;

  const handleAnswerChange = (val) => {
    if (isSubmittedRef.current) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: val
    }));
  };

  return (
    <div className="space-y-4">
      {/* 상단 상태바 */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold text-slate-500">{quizTitle}</div>
          <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
            문항 {currentIndex + 1} / {questions.length}
            <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
              {currentQuestion.difficulty || '응용'} 단계
            </span>
          </div>
        </div>

        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-extrabold text-base ${
            isUrgent
              ? 'bg-red-50 text-red-700 border-red-300 animate-pulse'
              : 'bg-sky-50 text-sky-800 border-sky-200'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>남은 시간: {remainingSeconds}초</span>
        </div>
      </div>

      {/* 문항 번호 빠른 이동 바 */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((q, idx) => {
          const answered = Boolean((answers[q.id] || '').trim());
          const active = idx === currentIndex;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`w-9 h-9 rounded-lg text-xs font-extrabold border transition ${
                active
                  ? 'bg-sky-600 text-white border-sky-600'
                  : answered
                    ? 'bg-sky-50 text-sky-800 border-sky-300'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-sky-300'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* 문제 카드 */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
            {currentQuestion.type === 'multiple' ? '객관식 4지선다' : '주관식 단답형'}
          </span>
          <span>배점 {Math.round(100 / questions.length)}점</span>
        </div>

        <div className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed whitespace-pre-line">
          {currentQuestion.question}
        </div>

        {currentQuestion.visual && <QuestionVisualFigure visual={currentQuestion.visual} />}

        {currentQuestion.type === 'multiple' ? (
          <div className="space-y-2.5 pt-1">
            {(currentQuestion.options || []).map((opt, idx) => {
              const selected = currentAnswer === opt;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAnswerChange(opt)}
                  className={`w-full p-4 rounded-xl border text-left text-sm sm:text-base font-bold flex items-center gap-3 transition ${
                    selected
                      ? 'bg-sky-50 border-sky-500 text-sky-900 ring-1 ring-sky-500'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-sky-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold border shrink-0 ${
                      selected
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-slate-100 text-slate-600 border-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2 pt-1">
            <input
              type="text"
              value={currentAnswer}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="정답을 입력하세요"
              className="w-full p-4 rounded-xl border-2 border-slate-300 text-base font-bold text-slate-900 focus:outline-none focus:border-sky-500"
            />
            <p className="text-xs font-semibold text-slate-500">
              입력 안내: {currentQuestion.inputHint}
            </p>
          </div>
        )}
      </div>

      {/* 이전 / 다음 / 제출 내비게이션 */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          className={`px-5 py-3.5 rounded-xl text-sm font-extrabold border flex items-center gap-1.5 transition ${
            currentIndex === 0
              ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>이전 문제</span>
        </button>

        {!isLastQuestion ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
            className="px-6 py-3.5 rounded-xl text-sm font-extrabold bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-1.5 shadow-sm transition"
          >
            <span>다음 문제</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => triggerFinalSubmit(false)}
            className="px-7 py-3.5 rounded-xl text-sm font-extrabold bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2 shadow-sm transition"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>제출하기</span>
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 8. 화면 컴포넌트 3: 채점 결과 및 한눈에 보는 오답 노트 화면 (ResultScreen)
// ============================================================================

function ResultScreen({
  results,
  unitRecord,
  isNewHigh,
  isRetryWrongMode,
  isTimeoutSubmit,
  quizTitle,
  onRetryWrongOnly,
  onRetrySameUnit,
  onBackToSetup,
  onOpenWrongNotes
}) {
  const [showCorrectList, setShowCorrectList] = useState(false);

  const totalCount = results.length;
  const correctItems = results.filter((r) => r.isCorrect);
  const wrongItems = results.filter((r) => !r.isCorrect);
  const correctCount = correctItems.length;
  const wrongCount = wrongItems.length;
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const totalScore = accuracy;

  return (
    <div className="space-y-6">
      {/* 상단 점수 요약 카드 */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-slate-500">{quizTitle}</div>
            <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
              {isRetryWrongMode ? '오답 집중 복습 채점 결과' : '타임어택 평가 결과'}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {isTimeoutSubmit && (
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800 border border-amber-200">
                제한 시간 종료 자동 제출
              </span>
            )}
            {!isRetryWrongMode && isNewHigh && (
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-sky-600 text-white">
                최고 점수 갱신
              </span>
            )}
          </div>
        </div>

        {/* 점수 지표 4칸 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-center">
            <div className="text-xs font-bold text-sky-700">이번 총점</div>
            <div className="text-2xl font-extrabold text-sky-900 mt-1">{totalScore}점</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <div className="text-xs font-bold text-slate-500">정답 / 오답</div>
            <div className="text-lg font-extrabold text-slate-900 mt-1">
              <span className="text-sky-600">{correctCount}개</span> /{' '}
              <span className="text-red-600">{wrongCount}개</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <div className="text-xs font-bold text-slate-500">정답률</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{accuracy}%</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <div className="text-xs font-bold text-slate-500">단원 역대 최고 점수</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              {unitRecord ? `${unitRecord.highScore}점` : `${totalScore}점`}
            </div>
          </div>
        </div>

        {/* 상단 액션 버튼 3종 */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          {wrongCount > 0 && (
            <button
              type="button"
              onClick={() => onRetryWrongOnly(wrongItems.map((w) => w.question))}
              className="flex-1 min-w-[200px] py-3.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>틀린 문제만 다시 풀기 ({wrongCount}문제)</span>
            </button>
          )}
          <button
            type="button"
            onClick={onRetrySameUnit}
            className="flex-1 min-w-[160px] py-3.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-extrabold transition"
          >
            같은 단원 새 문제 풀기
          </button>
          <button
            type="button"
            onClick={onBackToSetup}
            className="py-3.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-sm font-extrabold transition"
          >
            다른 단원 선택하기
          </button>
        </div>
      </div>

      {/* 한눈에 보는 오답 노트 */}
      {wrongCount === 0 ? (
        <div className="bg-white border border-sky-200 rounded-2xl p-8 text-center space-y-2 shadow-sm">
          <Award className="w-10 h-10 text-sky-600 mx-auto" />
          <h3 className="text-lg font-extrabold text-slate-900">
            모든 문제를 정확하게 맞혔습니다
          </h3>
          <p className="text-sm text-slate-600">
            완벽한 실력입니다. 다음 단원이나 더 높은 난이도에 도전해 보세요.
          </p>
        </div>
      ) : (
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <h3 className="text-lg font-extrabold text-slate-900">
              오답 노트 ({wrongCount}문제)
            </h3>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500">제출 완료된 답안은 수정할 수 없습니다.</span>
              <button
                type="button"
                onClick={onOpenWrongNotes}
                className="text-xs font-extrabold text-sky-700 hover:underline"
              >
                누적 오답노트 상세 풀이 보기
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {wrongItems.map((item) => (
              <div
                key={item.question.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3.5"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">
                    문항 {item.index + 1} · {item.question.type === 'multiple' ? '객관식' : '주관식'}
                  </span>
                  <span className="text-red-600 font-extrabold">오답</span>
                </div>

                <div className="text-base font-extrabold text-slate-900 leading-relaxed whitespace-pre-line">
                  {item.question.question}
                </div>

                {item.question.visual && <QuestionVisualFigure visual={item.question.visual} />}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">내가 입력한 답</div>
                    <div className="text-sm font-extrabold text-red-600 mt-0.5">
                      {item.userAnswer || '미응답'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">실제 정답</div>
                    <div className="text-sm font-extrabold text-sky-600 mt-0.5">
                      {item.question.answer}
                    </div>
                  </div>
                </div>

                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="font-extrabold text-slate-900">한 줄 풀이: </span>
                  {item.question.explanation}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 맞힌 문제 선택적 확인 영역 */}
      {correctCount > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <button
            type="button"
            onClick={() => setShowCorrectList((prev) => !prev)}
            className="w-full flex items-center justify-between text-sm font-extrabold text-slate-700"
          >
            <span>맞힌 문제 정답 및 해설 확인 ({correctCount}문제)</span>
            {showCorrectList ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>

          {showCorrectList && (
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
              {correctItems.map((item) => (
                <div key={item.question.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-500">문항 {item.index + 1}</span>
                    <span className="text-sky-600 font-extrabold">정답 ({item.question.answer})</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{item.question.question}</div>
                  <div className="text-xs text-slate-600">{item.question.explanation}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. 화면 컴포넌트 4: 누적 오답노트 & 공식·단계별 풀이 전략 화면 (WrongNoteScreen)
// ============================================================================

function WrongNoteScreen({ wrongNotes, onRemoveWrongNote, onStartWrongQuiz, onBack }) {
  const [filterSubject, setFilterSubject] = useState('전체');
  const [expandedIds, setExpandedIds] = useState({});

  const filteredNotes = useMemo(() => {
    if (filterSubject === '전체') return wrongNotes;
    return wrongNotes.filter((item) => item.question.subject === filterSubject);
  }, [wrongNotes, filterSubject]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              누적 오답노트 및 단계별 풀이 전략
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              지금까지 틀린 모든 문항을 과목별로 모아 공식·도해와 단계별 접근법을 복습할 수 있습니다.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {filteredNotes.length > 0 && (
              <button
                type="button"
                onClick={() => onStartWrongQuiz(filteredNotes.map((n) => n.question))}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>선택 오답 집중 테스트 ({filteredNotes.length}문제)</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBack}
              className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-extrabold text-slate-700 hover:bg-slate-50"
            >
              단원 선택으로
            </button>
          </div>
        </div>

        {/* 과목 필터 */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {['전체', ...SUBJECTS, '자기주도'].map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => setFilterSubject(subj)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                filterSubject === subj
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      {filteredNotes.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2 shadow-sm">
          <BookmarkCheck className="w-9 h-9 text-sky-600 mx-auto" />
          <div className="text-base font-extrabold text-slate-900">
            저장된 오답 문항이 없습니다
          </div>
          <p className="text-xs text-slate-500">
            타임어택 퀴즈를 풀고 틀린 문제가 생기면 이곳에 자동으로 누적 정리됩니다.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotes.map((entry) => {
            const q = entry.question;
            const strategy = customMaterialGenerator.buildSolvingStrategy(q);
            const isExpanded = Boolean(expandedIds[q.id]);

            return (
              <article
                key={q.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="px-2.5 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                      {q.grade} {q.subject} · {q.unit}
                    </span>
                    <span className="text-red-600 font-extrabold">
                      누적 오답 {entry.wrongCount}회
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveWrongNote(q.id)}
                    className="text-xs font-bold text-slate-400 hover:text-red-600 flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>복습 완료 삭제</span>
                  </button>
                </div>

                <div className="text-base font-extrabold text-slate-900 leading-relaxed whitespace-pre-line">
                  {q.question}
                </div>

                {q.visual && <QuestionVisualFigure visual={q.visual} />}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">최근 내가 입력한 답</div>
                    <div className="text-sm font-extrabold text-red-600 mt-0.5">
                      {entry.lastWrongAnswer}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">실제 정답</div>
                    <div className="text-sm font-extrabold text-sky-600 mt-0.5">{q.answer}</div>
                  </div>
                </div>

                {/* 단계별 풀이 전략 & 공식·도해 아코디언 */}
                <div className="rounded-xl border border-sky-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleExpand(q.id)}
                    className="w-full px-4 py-3 bg-sky-50/80 hover:bg-sky-100/70 flex items-center justify-between text-xs sm:text-sm font-extrabold text-sky-900 transition"
                  >
                    <span>이 문제는 어떻게 풀어야 할까요? (공식 · 도해 · 단계별 전략 보기)</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="p-4 space-y-3.5 text-xs sm:text-sm text-slate-800 border-t border-sky-100 bg-sky-50/30">
                      {strategy.formulaBox && (
                        <div className="bg-white border border-sky-200 rounded-xl p-3.5 shadow-sm">
                          <span className="text-[11px] font-bold text-sky-700 block">
                            {strategy.formulaBox.label}
                          </span>
                          <div className="text-sm sm:text-base font-extrabold text-slate-900 font-mono bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2 my-1.5 text-center">
                            {strategy.formulaBox.expression}
                          </div>
                          {strategy.formulaBox.note && (
                            <span className="text-[11px] text-slate-500 block">
                              {strategy.formulaBox.note}
                            </span>
                          )}
                        </div>
                      )}

                      {!q.visual && strategy.visual && (
                        <QuestionVisualFigure visual={strategy.visual} />
                      )}

                      <div>
                        <span className="font-extrabold text-sky-800 block mb-0.5">
                          출제 포인트
                        </span>
                        <p className="text-slate-700">{strategy.conceptFocus}</p>
                      </div>
                      <div>
                        <span className="font-extrabold text-sky-800 block mb-0.5">
                          1단계 · 문제 접근법
                        </span>
                        <p className="text-slate-700 leading-relaxed">{strategy.step1}</p>
                      </div>
                      <div>
                        <span className="font-extrabold text-sky-800 block mb-0.5">
                          2단계 · 정답 도출 과정
                        </span>
                        <p className="text-slate-700 leading-relaxed">{strategy.step2}</p>
                      </div>
                      <div className="pt-2 border-t border-sky-200/70">
                        <span className="font-extrabold text-amber-800 block mb-0.5">
                          3단계 · 실수 방지 핵심 팁
                        </span>
                        <p className="text-slate-700 leading-relaxed">{strategy.step3}</p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 10. 화면 컴포넌트 5: 강의 요약 및 복습실 전용 화면 (LectureScreen)
// ============================================================================

function LectureScreen({
  lectureNotes,
  onSaveLectureNote,
  onDeleteLectureNote,
  onStartQuizFromSummary,
  onBack
}) {
  const [lectureUrl, setLectureUrl] = useState('');
  const [lectureTitle, setLectureTitle] = useState('');
  const [lectureRawText, setLectureRawText] = useState('');
  const [currentSummary, setCurrentSummary] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState('');

  const [quizCount, setQuizCount] = useState(5);
  const [quizDiff, setQuizDiff] = useState('응용');

  const recommendedSeconds = useMemo(() => {
    return quizUtils.calculateRecommendedTime({
      subject: '자기주도',
      grade: '중2',
      count: quizCount,
      difficulty: quizDiff
    });
  }, [quizCount, quizDiff]);

  const handleAnalyzeLecture = async () => {
    if (!lectureUrl.trim() && !lectureTitle.trim() && !lectureRawText.trim()) return;
    setIsAnalyzing(true);
    setAnalyzeError('');
    try {
      const summary = await customMaterialGenerator.summarizeLectureLinkAsync({
        title: lectureTitle,
        sourceUrl: lectureUrl,
        rawText: lectureRawText
      });
      if (!lectureTitle.trim() && summary.inferredTopic) {
        setLectureTitle(summary.inferredTopic);
      }
      setCurrentSummary(summary);
    } catch (err) {
      setCurrentSummary(null);
      setAnalyzeError(
        err instanceof Error && err.message
          ? err.message
          : '강의 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFillSampleLecture = () => {
    setLectureUrl('https://www.youtube.com/watch?v=FoJcTLfhSUQ');
    setLectureTitle('');
    setLectureRawText('');
    setCurrentSummary(null);
    setAnalyzeError('');
  };

  const handleSaveCurrentSummary = () => {
    if (!currentSummary) return;
    onSaveLectureNote({
      title: lectureTitle.trim() || currentSummary.inferredTopic,
      sourceUrl: lectureUrl.trim(),
      platformLabel: currentSummary.platformLabel,
      keywords: currentSummary.keywords,
      bulletPoints: currentSummary.bulletPoints,
      visualPack: currentSummary.visualPack,
      compiledSummaryText: currentSummary.compiledSummaryText
    });
  };

  const canAnalyze = Boolean(lectureUrl.trim() || lectureTitle.trim() || lectureRawText.trim());

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">강의 요약 및 복습실</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              온라인 강의 링크(URL)만 넣어도 실제 강의 주제를 자동 분석해 공식·그림 도해와 함께 요약하고 문제로 출제합니다.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleFillSampleLecture}
              className="px-3 py-1.5 rounded-lg text-xs font-bold border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
            >
              예시 유튜브 링크 채우기
            </button>
            <button
              type="button"
              onClick={onBack}
              className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            >
              단원 선택으로
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-slate-700 block">강의 링크 (URL)</label>
            <input
              type="url"
              value={lectureUrl}
              onChange={(e) => setLectureUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-slate-700 block">
              강의 제목 (비워두면 링크 내용을 분석해 자동 생성)
            </label>
            <input
              type="text"
              value={lectureTitle}
              onChange={(e) => setLectureTitle(e.target.value)}
              placeholder="비워두면 실제 강의 제목을 자동으로 가져옵니다"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-extrabold text-slate-700 block">
            강의 자막 · 스크립트 또는 필기 내용 (선택 입력 시 더욱 정밀하게 요약됩니다)
          </label>
          <textarea
            rows={3}
            value={lectureRawText}
            onChange={(e) => setLectureRawText(e.target.value)}
            placeholder="강의 설명 내용이나 핵심 필기를 함께 붙여넣으면 문맥과 핵심 용어를 정밀 분석해 요약 노트를 생성합니다."
            className="w-full p-3.5 rounded-xl border border-slate-300 text-sm leading-relaxed focus:outline-none focus:border-sky-500"
          />
        </div>

        <button
          type="button"
          disabled={!canAnalyze || isAnalyzing}
          onClick={handleAnalyzeLecture}
          className={`w-full py-3.5 px-5 rounded-xl text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 transition ${
            canAnalyze && !isAnalyzing
              ? 'bg-sky-600 hover:bg-sky-700 text-white shadow-sm cursor-pointer'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>
            {isAnalyzing
              ? '강의 링크 정보와 핵심 개념을 분석하고 있습니다...'
              : '강의 링크 분석 및 핵심 내용 요약하기'}
          </span>
        </button>

        {analyzeError && (
          <div className="p-3.5 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs sm:text-sm font-semibold">
            {analyzeError}
          </div>
        )}
      </div>

      {/* 생성된 강의 요약 카드 */}
      {currentSummary && (
        <div className="bg-white border-2 border-sky-300 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <span className="inline-block text-xs font-extrabold px-2.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 mb-1.5">
                {currentSummary.platformLabel}
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">
                {lectureTitle.trim() || currentSummary.inferredTopic}
              </h3>
              {currentSummary.sourceUrl && (
                <a
                  href={currentSummary.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-sky-600 mt-1 break-all"
                >
                  <span>{currentSummary.sourceUrl}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={handleSaveCurrentSummary}
              className="px-3.5 py-2 rounded-xl border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-extrabold transition"
            >
              요약 노트에 보관하기
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-slate-600 mr-1">추출된 핵심 키워드:</span>
            {currentSummary.keywords.map((kw) => (
              <span
                key={kw}
                className="text-xs font-bold px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200"
              >
                #{kw}
              </span>
            ))}
          </div>

          {/* 핵심 공식 + 시각 도해 + 단계별 흐름 카드 */}
          <ConceptFormulaAndDiagramCard conceptPack={currentSummary.visualPack} />

          {/* 3단계 핵심 요약 본문 */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="text-xs font-extrabold text-slate-500">핵심 내용 요약 정리</div>
            <ul className="space-y-2 text-sm text-slate-800">
              {currentSummary.bulletPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="font-extrabold text-sky-600 shrink-0">{idx + 1}.</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 요약 내용으로 바로 타임어택 출제 */}
          <div className="p-4 rounded-xl bg-sky-50/60 border border-sky-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-slate-900">
                요약된 강의 내용으로 바로 문제 풀기
              </span>
              <span className="text-xs font-bold text-sky-700">
                {quizCount}문제 · {quizDiff} 난이도 · {recommendedSeconds}초
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>출제 문항 수: {quizCount}문제</span>
                  <span>제한 시간: {recommendedSeconds}초</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={10}
                  step={1}
                  value={quizCount}
                  onChange={(e) => setQuizCount(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {DIFFICULTY_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setQuizDiff(lvl)}
                    className={`py-2 rounded-lg text-xs font-bold border transition ${
                      quizDiff === lvl
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onStartQuizFromSummary({
                  title: lectureTitle.trim() || currentSummary.inferredTopic,
                  sourceUrl: currentSummary.sourceUrl,
                  rawText: currentSummary.compiledSummaryText,
                  count: quizCount,
                  difficulty: quizDiff,
                  timeLimitSeconds: recommendedSeconds
                })
              }
              className="w-full py-3.5 px-5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition"
            >
              <Play className="w-4 h-4" />
              <span>
                이 강의 요약으로 타임어택 시작 ({quizCount}문제 / {recommendedSeconds}초)
              </span>
            </button>
          </div>
        </div>
      )}

      {/* 보관된 강의 요약 노트 목록 */}
      <section className="space-y-3">
        <h3 className="text-base font-extrabold text-slate-900">
          보관된 강의 요약 노트 ({lectureNotes.length}개)
        </h3>
        {lectureNotes.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-xs text-slate-500">
            아직 보관된 강의 요약 노트가 없습니다. 위에서 강의 링크를 분석한 뒤 보관해 보세요.
          </div>
        ) : (
          <div className="space-y-3">
            {lectureNotes.map((note) => (
              <div
                key={note.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-sky-700">
                      {note.platformLabel} · 저장일 {note.savedAt}
                    </div>
                    <div className="text-base font-extrabold text-slate-900 mt-0.5">{note.title}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onStartQuizFromSummary({
                          title: note.title,
                          sourceUrl: note.sourceUrl,
                          rawText: note.compiledSummaryText,
                          count: 5,
                          difficulty: '응용',
                          timeLimitSeconds: 70
                        })
                      }
                      className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold"
                    >
                      이 노트로 문제 풀기
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteLectureNote(note.id)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-400 hover:text-red-600"
                    >
                      삭제
                    </button>
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 bg-slate-50 p-3.5 rounded-lg border border-slate-100">
                  {note.bulletPoints.map((pt, i) => (
                    <li key={i} className="leading-relaxed">
                      {i + 1}. {pt}
                    </li>
                  ))}
                </ul>

                {note.visualPack && <ConceptFormulaAndDiagramCard conceptPack={note.visualPack} />}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================================
// 11. 메인 애플리케이션 컴포넌트 (App)
// ============================================================================

export default function App() {
  const [screen, setScreen] = useState('setup');
  const [quizConfig, setQuizConfig] = useState(null);
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [timeLimitSeconds, setTimeLimitSeconds] = useState(120);
  const [quizTitle, setQuizTitle] = useState('');

  const [isRetryWrongMode, setIsRetryWrongMode] = useState(false);
  const [isTimeoutSubmit, setIsTimeoutSubmit] = useState(false);
  const [gradedResults, setGradedResults] = useState([]);
  const [latestUnitRecord, setLatestUnitRecord] = useState(null);
  const [isNewHighRecord, setIsNewHighRecord] = useState(false);

  const [wrongNotes, setWrongNotes] = useState(() => storageUtils.getWrongNotes());
  const [lectureNotes, setLectureNotes] = useState(() => storageUtils.getLectureNotes());

  const handleStartCurriculumQuiz = (config) => {
    const pool = buildUnitQuestionPool(
      config.subject,
      config.grade,
      config.semester,
      config.unit
    );
    const picked = quizUtils.pickProgressiveQuizQuestions(
      pool,
      config.questionCount,
      config.difficulty
    );

    setQuizConfig({ ...config, mode: 'curriculum' });
    setActiveQuestions(picked);
    setTimeLimitSeconds(config.timeLimitSeconds);
    setQuizTitle(`${config.grade} ${config.subject} · ${config.semester} [${config.unit}]`);
    setIsRetryWrongMode(false);
    setIsTimeoutSubmit(false);
    setScreen('quiz');
  };

  const handleStartCustomQuiz = (customCfg) => {
    const generated = customMaterialGenerator.extractQuestionsFromText(customCfg);

    setQuizConfig({ ...customCfg, mode: 'custom' });
    setActiveQuestions(generated);
    setTimeLimitSeconds(customCfg.timeLimitSeconds);
    setQuizTitle(`자기주도 자료 평가 · [${customCfg.title}]`);
    setIsRetryWrongMode(false);
    setIsTimeoutSubmit(false);
    setScreen('quiz');
  };

  const handleStartWrongOnlyQuiz = (wrongQuestions) => {
    if (!wrongQuestions || wrongQuestions.length === 0) return;
    const retryTime = quizUtils.calculateRecommendedTime({
      subject: wrongQuestions[0].subject || '수학',
      grade: wrongQuestions[0].grade || '중2',
      count: wrongQuestions.length,
      difficulty: '응용'
    });

    setActiveQuestions(wrongQuestions);
    setTimeLimitSeconds(retryTime);
    setQuizTitle(`오답 집중 재도전 (${wrongQuestions.length}문제)`);
    setIsRetryWrongMode(true);
    setIsTimeoutSubmit(false);
    setScreen('quiz');
  };

  const handleQuizSubmit = useCallback(
    (userAnswersMap, isTimeout) => {
      const results = activeQuestions.map((q, index) => {
        const rawAns = userAnswersMap[q.id] || '';
        const isCorrect = quizUtils.gradeAnswer(q, rawAns);
        return {
          index,
          question: q,
          userAnswer: rawAns.trim(),
          isCorrect
        };
      });

      const wrongItems = results.filter((r) => !r.isCorrect);
      if (wrongItems.length > 0) {
        const updatedWrongNotes = storageUtils.addWrongQuestions(wrongItems);
        setWrongNotes(updatedWrongNotes);
      }

      const correctCount = results.filter((r) => r.isCorrect).length;
      const score = results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0;

      if (!isRetryWrongMode && quizConfig && quizConfig.mode === 'curriculum') {
        const unitId = storageUtils.getUnitId(
          quizConfig.subject,
          quizConfig.grade,
          quizConfig.semester,
          quizConfig.unit
        );
        const { record, isNewHigh } = storageUtils.saveUnitRecord(unitId, score);
        setLatestUnitRecord(record);
        setIsNewHighRecord(isNewHigh);
      } else {
        setLatestUnitRecord(null);
        setIsNewHighRecord(false);
      }

      setGradedResults(results);
      setIsTimeoutSubmit(Boolean(isTimeout));
      setScreen('result');
    },
    [activeQuestions, isRetryWrongMode, quizConfig]
  );

  const handleRetrySameUnit = () => {
    if (!quizConfig) {
      setScreen('setup');
      return;
    }
    if (quizConfig.mode === 'curriculum') {
      handleStartCurriculumQuiz(quizConfig);
    } else {
      handleStartCustomQuiz(quizConfig);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* 상단 고정 시험지 헤더 */}
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setScreen('setup')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
              Q
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                초·중·고 국·영·수·사·과 단원별 타임어택
              </h1>
              <p className="text-[11px] text-slate-500">
                교육과정 단원평가 · 강의 링크 요약 · 누적 오답노트
              </p>
            </div>
          </button>

          {/* 우측 상단 내비게이션: 단원 선택 / 강의 / 오답노트 */}
          <nav className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setScreen('setup')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition ${
                screen === 'setup'
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
              }`}
            >
              단원 선택
            </button>

            <button
              type="button"
              onClick={() => setScreen('lecture')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border flex items-center gap-1.5 transition ${
                screen === 'lecture'
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>강의</span>
            </button>

            <button
              type="button"
              onClick={() => setScreen('wrong_notes')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border flex items-center gap-1.5 transition ${
                screen === 'wrong_notes'
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span>오답노트</span>
              {wrongNotes.length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[11px] font-extrabold ${
                    screen === 'wrong_notes'
                      ? 'bg-white text-sky-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {wrongNotes.length}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* 메인 콘텐츠 컨테이너 */}
      <main className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        {screen === 'setup' && (
          <SetupScreen
            onStartQuiz={handleStartCurriculumQuiz}
            onStartCustomQuiz={handleStartCustomQuiz}
          />
        )}

        {screen === 'quiz' && (
          <QuizScreen
            questions={activeQuestions}
            timeLimitSeconds={timeLimitSeconds}
            quizTitle={quizTitle}
            onSubmitQuiz={handleQuizSubmit}
          />
        )}

        {screen === 'result' && (
          <ResultScreen
            results={gradedResults}
            unitRecord={latestUnitRecord}
            isNewHigh={isNewHighRecord}
            isRetryWrongMode={isRetryWrongMode}
            isTimeoutSubmit={isTimeoutSubmit}
            quizTitle={quizTitle}
            onRetryWrongOnly={handleStartWrongOnlyQuiz}
            onRetrySameUnit={handleRetrySameUnit}
            onBackToSetup={() => setScreen('setup')}
            onOpenWrongNotes={() => setScreen('wrong_notes')}
          />
        )}

        {screen === 'wrong_notes' && (
          <WrongNoteScreen
            wrongNotes={wrongNotes}
            onRemoveWrongNote={(id) => setWrongNotes(storageUtils.removeWrongQuestion(id))}
            onStartWrongQuiz={handleStartWrongOnlyQuiz}
            onBack={() => setScreen('setup')}
          />
        )}

        {screen === 'lecture' && (
          <LectureScreen
            lectureNotes={lectureNotes}
            onSaveLectureNote={(note) => setLectureNotes(storageUtils.saveLectureNote(note))}
            onDeleteLectureNote={(id) => setLectureNotes(storageUtils.deleteLectureNote(id))}
            onStartQuizFromSummary={handleStartCustomQuiz}
            onBack={() => setScreen('setup')}
          />
        )}
      </main>
    </div>
  );
}