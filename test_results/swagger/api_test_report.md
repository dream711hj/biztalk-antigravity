# Swagger UI API 테스트 결과 보고서

- **테스트 일시**: 2026-12-28
- **테스트 대상**: `http://localhost:8000/docs` (업무 말투 변환기 API `0.1.0`, OAS `3.1`)
- **테스트 도구**: Playwright MCP (Chromium, `1280x900`)

---

## 1. 테스트 요약

| 번호 | 엔드포인트 | 메서드 | 상태 코드 | 결과 | 비고 |
|---|---|---|---|---|---|
| 1 | `/health` | `GET` | `200 OK` | **PASS** | `{"status": "ok"}` 반환 |
| 2 | `/api/convert` | `POST` | `200 OK` | **PASS** | `solar-pro4` 기반 말투 변환 응답 반환 |

---

## 2. 초기 화면 확인

Swagger UI 접속 시 `convert` (`POST /api/convert`) 및 `default` (`GET /health`) 엔드포인트와 스키마(`ConvertRequest`, `ConvertResponse`, `HTTPValidationError`, `ValidationError`)가 정상 렌더링되었습니다.

![Swagger UI 초기 화면](./01_swagger_initial-2026-12-28T06-46-04-172Z.png)

---

## 3. API별 상세 테스트 결과

### 3-1. `GET /health`

- **Request URL**: `http://localhost:8000/health`
- **Response Status**: `200 OK`
- **Response Body**:
  ```json
  {
    "status": "ok"
  }
  ```
- **Response Headers**: `content-type: application/json`, `server: uvicorn`

![GET /health 테스트 결과](./02_health_test-2026-12-28T06-46-22-195Z.png)

---

### 3-2. `POST /api/convert`

- **Request URL**: `http://localhost:8000/api/convert`
- **Request Body**:
  ```json
  {
    "text": "내일까지 보고서 제출 어려울 것 같음",
    "target_audience": "boss"
  }
  ```
- **Response Status**: `200 OK`
- **Response Body**:
  ```json
  {
    "converted_text": "죄송합니다만, 내일 중으로 보고서를 제출하는 것이 어려울 것으로 예상됩니다. 현재 진행 상황을 고려하여 가능한 한 신속히 완료할 수 있도록 노력하겠습니다. 양해 부탁드립니다.",
    "target_audience": "boss",
    "original_text": "내일까지 보고서 제출 어려울 것 같음"
  }
  ```
- **Response Headers**: `access-control-allow-origin: *`, `content-type: application/json`, `server: uvicorn`

![POST /api/convert 테스트 결과](./03_convert_test-2026-12-28T06-46-55-161Z.png)
