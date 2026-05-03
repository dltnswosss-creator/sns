const SLIDE_TEMPLATE = `{
  "topic": "주제 한 줄 요약",
  "mainImageKeyword": "2-3 English words representing the core subject for photo search (e.g. 'deep squat exercise', 'knee joint anatomy')",
  "slides": [
    {
      "id": 1,
      "type": "cover",
      "headline": "사람들이 멈출 수밖에 없는 후킹 헤드라인 (20자 이내, 숫자·반전·FOMO 활용)",
      "subtitle": "구체적인 부제목으로 기대감 형성 (30자 이내)"
    },
    {
      "id": 2,
      "type": "problem",
      "title": "이 주제가 왜 중요한가",
      "body": "독자가 강하게 공감할 수 있는 문제 상황 (3줄 이내)"
    },
    {
      "id": 3,
      "type": "finding",
      "title": "핵심 발견 첫 번째",
      "body": "구체적인 내용과 사례 포함 (3줄 이내)",
      "emoji": "관련 이모지 1개",
      "imageKeyword": "2-3 English words for Unsplash photo"
    },
    {
      "id": 4,
      "type": "finding",
      "title": "핵심 발견 두 번째",
      "body": "구체적인 내용과 사례 포함 (3줄 이내)",
      "emoji": "관련 이모지 1개",
      "imageKeyword": "2-3 English words for Unsplash photo"
    },
    {
      "id": 5,
      "type": "finding",
      "title": "핵심 발견 세 번째",
      "body": "구체적인 내용과 사례 포함 (3줄 이내)",
      "emoji": "관련 이모지 1개",
      "imageKeyword": "2-3 English words for Unsplash photo"
    },
    {
      "id": 6,
      "type": "data",
      "stat": "가장 충격적인 핵심 수치 (예: 73%, 2.4배, 15분)",
      "statLabel": "이 수치가 의미하는 것 (15자 이내)",
      "body": "수치의 맥락과 의미 (2줄 이내)",
      "imageKeyword": "2-3 English words for Unsplash photo"
    },
    {
      "id": 7,
      "type": "surprise",
      "headline": "대부분이 모르는 반전 사실 (충격적이고 구체적으로)",
      "body": "반전의 근거와 자세한 설명 (3줄 이내)",
      "imageKeyword": "2-3 English words for Unsplash photo"
    },
    {
      "id": 8,
      "type": "application",
      "title": "지금 당장 해볼 수 있는 것",
      "items": ["실천 방법 1 (매우 구체적으로)", "실천 방법 2 (매우 구체적으로)", "실천 방법 3 (매우 구체적으로)"]
    },
    {
      "id": 9,
      "type": "summary",
      "headline": "핵심을 한 문장으로 (강렬하고 기억에 남게, 20자 이내)",
      "body": "전체 내용의 핵심 2-3줄 정리"
    },
    {
      "id": 10,
      "type": "cta",
      "title": "이 정보가 도움됐다면?",
      "body": "저장하고 필요할 때 꺼내보세요.\\n팔로우하면 매주 이런 인사이트를 전달해드려요."
    }
  ]
}`;

const RULES = `
핵심 규칙:
- 모든 내용은 반드시 한국어로 작성
- 커버 헤드라인은 호기심/충격/FOMO 심리 중 하나를 반드시 활용
- 구체적인 수치와 실제 사례를 포함할 것
- 독자가 "저장해야겠다"고 느끼게 만들 것
- imageKeyword는 반드시 영어 2-3단어로 작성 (Unsplash 검색용)
- JSON 형식 외 다른 텍스트 없이 JSON만 출력`;

export function buildPrompt(text: string): string {
  return `당신은 한국 인스타그램 카드뉴스 전문 에디터입니다.
아래 요약을 바탕으로 사람들이 저장하고 공유하는 바이럴 카드뉴스 10장을 기획하세요.
각 슬라이드는 서로 다른 내용을 담고, 1번부터 10번까지 자연스럽게 이어지는 스토리 흐름을 만드세요.
모든 내용은 반드시 한국어로 작성하세요.

요약:
${text.slice(0, 8000)}

아래 JSON 형식으로만 출력하세요 (JSON 외 다른 텍스트 없음):
${SLIDE_TEMPLATE}
${RULES}`;
}

export function buildPDFPrompt(): string {
  return `당신은 한국 인스타그램 카드뉴스 전문 에디터입니다.
첨부된 PDF 문서를 직접 읽고 분석하여 사람들이 저장하고 공유하는 바이럴 카드뉴스 10장을 기획하세요.
영어 논문이라면 한국어로 번역 후 작성하세요.

아래 JSON 형식으로만 출력하세요 (JSON 외 다른 텍스트 없음):
${SLIDE_TEMPLATE}
${RULES}`;
}
