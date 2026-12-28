# STEP 2. 백엔드 구현 계획 (Plan)

- **작성일**: 2026-12-28
- **대상 단계**: `PRD_업무말투변환기.md` → `8. 단계별 구현 순서` → `STEP 2. 백엔드 구현`

---

## 1. 사전 조사 결과 (`context7` 및 설치 패키지 확인)

- **`langchain-upstage` (`0.7.7`)**: `ChatUpstage(model="solar-pro4")`로 초기화하며 `UPSTAGE_API_KEY` 환경 변수를 사용합니다. `SystemMessage`와 `HumanMessage` 리스트를 `chat.invoke([...])`에 전달하고 `response.content`로 변환 결과를 반환받습니다.
- **FastAPI (`0.169.1`) / Pydantic (`2.14.4`)**: `APIRouter`, `CORSMiddleware`, `StaticFiles` / `FileResponse`를 사용해 API 라우팅과 정적 페이지(`frontend/index.html`) 서빙을 함께 구성합니다.

---

## 2. 구현 대상 파일 및 상세 설계

PRD §2(완료 체크리스트), §6(디렉토리 구조), §7(API 명세), §8(구현 순서)에 따라 아래 순서로 작성합니다.

1. **`backend/models/schemas.py`**
   - `TargetAudience = Literal["boss", "colleague", "client", "team"]`
   - `ConvertRequest(BaseModel)`:
     - `text: str` (최소 1자 이상, 공백만 입력 시 검증 실패 → 422 반환)
     - `target_audience: TargetAudience`
   - `ConvertResponse(BaseModel)`:
     - `converted_text: str`
     - `target_audience: TargetAudience`
     - `original_text: str`

2. **`backend/prompts/templates.py`**
   - `PROMPTS: dict[str, str]` 정의 (`boss`, `colleague`, `client`, `team` 4종)
   - PRD §5의 수신 대상별 어조 지침을 반영해, 불필요한 설명 없이 변환된 메시지만 출력하도록 시스템 프롬프트 구성

3. **`backend/services/tone_converter.py`**
   - `load_dotenv()`로 프로젝트 루트 `.env`의 `UPSTAGE_API_KEY` 로드
   - `convert_tone(text: str, target_audience: str) -> str` 구현 (`ChatUpstage(model="solar-pro4")` + `SystemMessage` + `HumanMessage`)

4. **`backend/routers/convert.py`**
   - `APIRouter()` 생성 및 `@router.post("/convert", response_model=ConvertResponse)` 구현
   - 변환 처리 중 오류 발생 시 `HTTPException(status_code=500, detail="LLM API 호출 중 오류가 발생했습니다.")` 반환

5. **`backend/main.py`**
   - FastAPI 앱 생성 및 `CORSMiddleware` 설정 (`allow_origins=["*"]`, `allow_methods=["*"]`, `allow_headers=["*"]`)
   - `GET /health` → `{"status": "ok"}`
   - `app.include_router(convert.router, prefix="/api")` → `POST /api/convert`
   - 정적 페이지 라우팅: `GET /`에서 `frontend/index.html` 반환(파일 존재 시 `FileResponse`, 미존재 시 안내 응답) 및 `css/`, `js/` 정적 디렉토리 마운트

---

## 3. 검증 기준 (Success Criteria)

1. `backend/`에서 `.venv\Scripts\uvicorn.exe main:app --port 8000` 정상 기동
2. `GET /health` → `200 OK` (`{"status": "ok"}`)
3. `GET /docs` → `200 OK` (Swagger UI 정상 접근)
4. `POST /api/convert` 빈 값 요청 → `422 Unprocessable Entity` 반환
5. `POST /api/convert` 정상 요청(`text`, `target_audience`) → `200 OK` 및 `converted_text`, `target_audience`, `original_text` 반환 확인
6. 완료 후 `PRD_업무말투변환기.md`의 백엔드 체크리스트 및 `STEP 2. 백엔드 구현` 항목 체크 표시
