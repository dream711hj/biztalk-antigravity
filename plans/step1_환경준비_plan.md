# STEP 1. 환경 준비 구현 계획 (Plan)

- **작성일**: 2026-12-28
- **대상 단계**: `PRD_업무말투변환기.md` → `8. 단계별 구현 순서` → `STEP 1. 환경 준비`

---

## 1. 사전 점검 결과

| 항목 | 현재 상태 | 비고 |
|---|---|---|
| GitHub 레포지토리 | 완료 | `origin`: `https://github.com/dream711hj/biztalk-antigravity.git` |
| Python 버전 | 확인 완료 | `Python 3.12.10` (요구사항 3.11+ 충족) |
| `.env` 파일 | 존재 확인 | 보안 규칙상 내용 비열람 |
| `.gitignore` | 보완 필요 | 현재 `.env`만 등록됨 |
| 디렉토리 구조 | 미생성 | `backend/`, `frontend/` 하위 폴더 생성 필요 |
| `.venv` 및 패키지 | 미생성 | 가상환경 생성 및 최신 패키지 설치 필요 |

---

## 2. 실행 단계

1. **디렉토리 구조 생성**
   - `backend/routers/`, `backend/services/`, `backend/prompts/`, `backend/models/`
   - `frontend/css/`, `frontend/js/`
2. **`.gitignore` 보완**
   - `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 포함
3. **Python 가상환경(`.venv`) 생성**
   - `python -m venv .venv`
4. **의존성 설치 및 `backend/requirements.txt` 작성**
   - 대상 패키지: `fastapi`, `uvicorn`, `langchain`, `langchain-upstage`, `python-dotenv`, `pydantic`
   - `.venv`에 최신 버전 설치 후 실제 설치된 최신 버전을 `backend/requirements.txt`에 명시
5. **문서 최신화**
   - [PRD_업무말투변환기.md](../PRD_업무말투변환기.md)의 `STEP 1. 환경 준비` 완료 체크 표시
   - 필요 시 [AGENTS.md](../AGENTS.md) 반영

---

## 3. 검증 기준 (Success Criteria)

- `backend/` 및 `frontend/` 하위 디렉토리 구조가 PRD §6과 일치함
- `.gitignore`에 `.env` 및 `.venv/`가 포함되어 `git status`에서 추적 제외됨
- `.venv\Scripts\python.exe -c "import fastapi, uvicorn, langchain, langchain_upstage, dotenv, pydantic"` 실행이 오류 없이 통과함
- `backend/requirements.txt`에 설치된 패키지의 최신 버전이 명시됨
