const API_BASE = window.location.protocol === "file:" ? "http://localhost:8000" : "";

const targetButtons = document.querySelectorAll(".target-btn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const statusMessage = document.getElementById("statusMessage");

let selectedTarget = "";

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("is-error", isError);
}

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  convertBtn.textContent = isLoading ? "변환 중..." : "변환하기";
  if (isLoading) {
    setStatus("말투를 변환하고 있습니다...");
  }
}

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    targetButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    selectedTarget = button.dataset.target || "";
    setStatus("");
  });
});

async function convertTone() {
  const text = inputText.value.trim();

  if (!selectedTarget) {
    setStatus("받는 사람을 먼저 선택해 주세요.", true);
    return;
  }

  if (!text) {
    setStatus("변환할 내용을 입력해 주세요.", true);
    inputText.focus();
    return;
  }

  setLoading(true);
  copyBtn.disabled = true;

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        target_audience: selectedTarget,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "변환 요청을 처리하지 못했습니다.");
    }

    outputText.value = data.converted_text;
    copyBtn.disabled = !data.converted_text;
    setStatus("변환이 완료되었습니다.");
  } catch (error) {
    setStatus(error.message || "변환 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.", true);
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  const text = outputText.value;
  if (!text) {
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "복사됨";
    setTimeout(() => {
      copyBtn.textContent = "복사하기";
    }, 2000);
  } catch {
    outputText.focus();
    outputText.select();
    const copied = document.execCommand("copy");
    if (copied) {
      copyBtn.textContent = "복사됨";
      setTimeout(() => {
        copyBtn.textContent = "복사하기";
      }, 2000);
    } else {
      setStatus("클립보드 복사에 실패했습니다. 직접 선택해 복사해 주세요.", true);
    }
  }
}

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
