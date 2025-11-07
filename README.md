# 💬 소개팅 대화 어시스턴트

상대방이 한 말을 입력하면, 호감도를 높이는 응답 제안과 대화 팁을 실시간으로 제공하는 웹 앱입니다.

## 🎯 주요 기능

- **실시간 응답 제안**: 상대의 말에 대한 세 가지 톤의 응답 제안 (편안한/정중한/재치있는)
- **호감도 팁**: 각 응답에 대한 구체적인 대화 전략 제공
- **대화 히스토리**: 지금까지의 대화 내용 추적
- **직관적인 UI**: 모던하고 사용하기 쉬운 인터페이스

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 열기

### 프로덕션 빌드

```bash
npm run build
npm run preview
```

## 🛠 기술 스택

- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Vite** - 빠른 개발 환경
- **Tailwind CSS** - 유틸리티 기반 스타일링

## 💡 AI 응답 생성 연동하기

현재 앱은 더미 데이터를 사용합니다. 실제 AI 응답을 받으려면 다음 중 하나를 선택하세요:

### 옵션 1: Anthropic Claude API 사용

1. `@anthropic-ai/sdk` 설치:
```bash
npm install @anthropic-ai/sdk
```

2. `.env.local` 파일 생성:
```
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

3. `src/utils/aiService.ts` 생성하여 API 연동

### 옵션 2: OpenAI API 사용

1. `openai` 패키지 설치:
```bash
npm install openai
```

2. `.env.local` 파일 생성:
```
VITE_OPENAI_API_KEY=your_api_key_here
```

### 옵션 3: 커스텀 백엔드 API

별도의 Node.js 백엔드 서버를 만들어 `/api/suggestions` 엔드포인트 제공

## 📱 사용 방법

1. 상대방이 한 말을 입력창에 입력
2. "💡 응답 제안 받기" 버튼 클릭
3. 세 가지 톤의 응답 제안 확인
4. 각 응답의 팁을 참고하여 실제 대화에 활용

## 🎨 응답 톤 종류

- **편안한 톤** (파란색): 친근하고 부담 없는 대화체
- **정중한 톤** (초록색): 예의 바르고 신중한 응답
- **재치있는 톤** (보라색): 유머러스하고 매력적인 답변

## 📝 향후 개선 사항

- [ ] 실제 AI API 연동
- [ ] 대화 컨텍스트 유지 (이전 대화 기억)
- [ ] 응답 복사 기능
- [ ] 다크 모드
- [ ] 다양한 상황별 프리셋 (첫 만남, 카페 데이트, 저녁 식사 등)
- [ ] 사용자 맞춤 설정 (말투, 성격 등)

## 📄 라이선스

MIT
