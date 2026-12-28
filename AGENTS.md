# AGENTS.md — 업무 말투 변환기 (`biztalk_antigravity`)

이 문서는 **업무 말투 변환기** 프로젝트를 개발할 때 Antigravity 에이전트가 반드시 준수해야 할 프로젝트 개요, 아키텍처 기준, 개발 원칙 및 작업 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (`biztalk_antigravity`)
- **목적**: 사용자가 전달하고 싶은 말을 편하게 입력하면, 수신 대상에 맞는 적절한 비즈니스 말투로 자동 변환해주는 One Day 웹 애플리케이션
- **참고 문서**:
  - 프로그램 개요서: `개요서_업무말투변환기.md`
  - 제품 요구사항 명세서(PRD): `PRD_업무말투변환기.md`

### 핵심 기능 및 범위
- **포함 기능**:
  - 원문 텍스트 입력 및 수신 대상 4종 선택 (`boss`: 상사/임원, `colleague`: 타팀 동료, `client`: 고객/외부, `team`: 팀 내 동료)
  - FastAPI + LangChain(`langchain-upstage`) + Upstage `solar-pro4` 기반 말투 변환 (`POST /api/convert`)
  - Health Check (`GET /health`), Swagger UI (`/docs`), 정적 페이지(`index.html`) 라우팅
  - 변환 중 로딩 표시, 결과 출력 및 클립보드 복사
- **제외 기능 (임의 추가 금지)**:
  - 로그인/회원 기능, DB 연동 및 변환 이력 저장, 과도한 디자인 고도화, 복잡한 에러 재시도 로직

---

## 2. 현재 상태 및 목표 디렉토리 구조

### 현재 존재하는 주요 파일
- `개요서_업무말투변환기.md` — 서비스 개요 및 사용자 시나리오
- `PRD_업무말투변환기.md` — 완료 체크리스트, API 명세, 구현 순서
- `.gitignore` — `.env` 제외 설정
- `.env` — 환경 변수 파일 (**절대 열람·출력·수정·커밋 금지**)
- `.agents/` — 에이전트 스킬 및 MCP 설정
  - `.agents/mcp_config.json` (`github`, `context7`, `playwright`)
  - `.agents/skills/karpathy-guidelines/SKILL.md`
  - `.agents/skills/frontend-design/SKILL.md`

### 목표 프로젝트 구조 (PRD 기준)
```text
biztalk_antigravity/
├── .venv/                      # Python 가상환경
├── backend/
│   ├── main.py                 # FastAPI 앱 + CORS + 정적 파일 라우팅
│   ├── routers/
│   │   └── convert.py          # POST /api/convert 라우터
│   ├── services/
│   │   └── tone_converter.py   # LangChain + solar-pro4 연동
│   ├── prompts/
│   │   └── templates.py        # 수신 대상별 시스템 프롬프트 (4종)
│   ├── models/
│   │   └── schemas.py          # Pydantic 요청/응답 스키마
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── .env                        # UPSTAGE_API_KEY (Git 제외)
├── .gitignore
├── AGENTS.md
├── 개요서_업무말투변환기.md
└── PRD_업무말투변환기.md
```

---

## 3. 기술 스택 및 실행 기준

| 영역 | 기술 | 비고 |
|------|------|------|
| 프론트엔드 | HTML5 / CSS3 / Vanilla JS (ES6+) | 프레임워크 사용 안 함 |
| 백엔드 | Python 3.11+ / FastAPI / Uvicorn / Pydantic | `uvicorn main:app --reload --port 8000` |
| AI 연동 | 최신 `langchain`, `langchain-upstage` | 모델: `solar-pro4` |
| 환경 변수 | `python-dotenv` | `.env`의 `UPSTAGE_API_KEY` 로드 |
| 배포 | GitHub / Vercel | 프론트엔드 및 백엔드 배포 |

---

## 4. Antigravity 필수 준수 규칙

### 4-1. 바이브 코딩 3원칙 (`PRD_업무말투변환기.md` 기준)
1. **완료 기준 우선**: PRD의 완료 체크리스트에 명시된 기능만 구현합니다. 요청받지 않은 기능(인증, DB, 부가 기능 등)을 임의로 추가하지 않습니다.
2. **조사 먼저, 구현 나중**: `langchain-upstage`, `solar-pro4` 등 외부 패키지/API를 연동하기 전에 반드시 `context7` MCP 또는 공식 문서로 최신 패키지 버전과 사용법을 먼저 확인한 뒤 코드를 작성합니다.
3. **버그는 분석 먼저, 수정 나중**: 오류 발생 시 코드를 바로 덮어쓰지 않고, 먼저 원인을 분석해 사용자에게 설명한 뒤 수정을 진행합니다.

### 4-2. 코딩 및 변경 원칙 (`karpathy-guidelines` 스킬)
- **Think Before Coding**: 가정을 명시적으로 밝히고, 모호하거나 여러 해석이 가능하면 임의로 결정하지 말고 질문합니다. 더 단순한 방법이 있으면 제안합니다.
- **Simplicity First**: 요청을 해결하는 최소한의 코드만 작성합니다. 단일 사용 코드에 대한 과도한 추상화, 요청되지 않은 설정/유연성, 불필요한 예외 처리를 지양합니다.
- **Surgical Changes**: 요청과 직접 관련된 파일과 라인만 수정합니다. 인접 코드·주석·포맷팅을 임의로 바꾸거나 기존 코드를 무단 삭제하지 않으며, 내 변경으로 인해 사용되지 않게 된 import/변수만 정리합니다.
- **Goal-Driven Execution**: "작동하게 만들기" 같은 모호한 기준 대신 검증 가능한 성공 기준(예: `/health` 200 응답, `/api/convert` 스키마 검증, 브라우저 UI 동작 확인)을 세우고 통과할 때까지 검증합니다.

### 4-3. UI/프론트엔드 원칙 (`frontend-design` 스킬)
- HTML/CSS/JS 작성 시 `frontend-design` 스킬의 지침을 따릅니다.
- 천편일률적인 AI 기본 템플릿 느낌을 피하고, "업무 말투 변환기"라는 주제에 맞는 의도적인 색상·타이포그래피·레이아웃 계획(토큰/와이어프레임 정리 → 검토 → 구현)을 거쳐 작성합니다.
- 사용자 관점의 명확한 한국어 카피라이팅(예: "변환하기", "복사하기")과 반응형·키보드 접근성을 기본으로 확보합니다.

### 4-4. 보안 및 환경 파일 보호
- **`.env` 절대 보호**: `.env` 파일의 내용을 읽거나 출력하거나 수정하지 않습니다. `.gitignore`에 `.env`, `__pycache__/`, `*.pyc`, `.venv/` 등이 유지되도록 관리합니다.
- **민감 정보 노출 금지**: `UPSTAGE_API_KEY`, `GITHUB_API_KEY`, `CONTEXT_API_KEY` 등 API 키나 토큰을 코드, 로그, 응답에 하드코딩하거나 노출하지 않습니다.
- **안전한 Git/명령 실행**: 사용자 승인 없이 `git commit`, `git push`, `git reset --hard`, `git push --force` 등 비가역적 작업을 실행하지 않습니다.

### 4-5. MCP 및 검증 활용
- **`context7`**: `requirements.txt` 작성 및 `fastapi`, `langchain`, `langchain-upstage`, `pydantic` 등 최신 API 시그니처 확인 시 우선 활용합니다.
- **`playwright`**: 프론트엔드 구현 후 실제 브라우저 렌더링, 수신 대상 선택 토글, API 연동 및 복사 버튼 동작 검증에 활용합니다.
- **`github`**: 사용자 요청 시 저장소 확인 및 코드 업로드 워크플로우에 활용합니다.

### 4-6. 소통 및 작업 절차
- 모든 응답과 문서화는 **한국어**를 기본으로 하며, 전문 용어는 필요 시 영문을 병기합니다.
- 다중 파일 생성/수정이나 5단계 이상 작업 전에는 **구현 계획을 먼저 제시하고 사용자 확인 후 진행**합니다.
- 구현 완료 후에는 실제 실행 및 테스트 결과(서버 기동, 엔드포인트 응답, UI 확인 등)를 사실대로 보고합니다.
