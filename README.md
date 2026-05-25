# 하나의 프롬프트, 세 개의 AI — Claude · Gemini · ChatGPT 프리젠테이션 비교

> 똑같은 **더배움공동체 연수 자료**를 Claude · Gemini · ChatGPT에게 동일한 요청으로 만들게 한 뒤,
> 세 결과물을 한 페이지에서 직접 실행하며 비교하는 프로젝트입니다.

**공통 프롬프트**
> "슬래시페이지의 더배움공동체 연수 자료를 보고, three.js를 활용해 인터랙티브한 프리젠테이션으로 만들어줘."

## 🔗 바로 보기

| | AI | 컨셉 | 실행 |
|---|---|---|---|
| 🟠 | **Claude** | 전체화면 파티클 모핑 (3,200 입자) | [`/claude/`](./claude/index.html) |
| 🔵 | **Gemini** | 슬라이드별 전용 3D + 학생 리포트 모달 | [`/gemini/`](./gemini/index.html) |
| 🟢 | **ChatGPT** | 3D 챕터 맵 + 발표자 메모 (Vite) | [`/chatgpt/`](./chatgpt/index.html) |

비교 랜딩 페이지는 루트 **[`index.html`](./index.html)** 입니다. 세 발표를 라이브 임베드로 함께 보여줍니다.

## 📁 구조

```
ppt_gptclaudegemini/
├─ index.html        # 비교 랜딩 (세 결과물 라이브 미리보기 + 상세 비교표)
├─ compare.css
├─ claude/           # Claude 결과물 (무빌드, 인라인 three.js)
│  ├─ index.html  styles.css  server.js  발표시작.bat
├─ gemini/           # Gemini 결과물 (무빌드, three.js r128)
│  ├─ index.html  style.css  main.js
└─ chatgpt/          # ChatGPT 결과물 (Vite 빌드 산출물)
   ├─ index.html  assets/
```

## ▶ 로컬에서 실행

정적 사이트이므로 어떤 정적 서버로도 열 수 있습니다.

```bash
# 예: Python
python -m http.server 8080
# 또는 Node
npx serve .
```

이후 브라우저에서 `http://localhost:8080` 접속.
(three.js와 한글 글꼴은 CDN에서 불러오므로 **인터넷 연결**이 필요합니다.)

> Claude 결과물만 단독으로 쓸 때는 `claude/발표시작.bat` 더블클릭으로도 실행됩니다.

## 🌐 GitHub Pages 배포

저장소 Settings → Pages → Branch: `main` / root 로 설정하면
`https://mintring125.github.io/ppt_gptclaudegemini/` 에서 바로 공개됩니다.
(ChatGPT 산출물의 에셋 경로는 상대경로로 조정되어 하위 경로 배포에서도 동작합니다.)

## 📝 비교 요약

- **Claude** — 인상·몰입형 비주얼 우선. 통일된 파티클 메타포, 설치 없이 즉시 실행.
- **Gemini** — 기능·실무 완성도 우선. 클릭형 학생 진단 모달, NEIS 기록 문구 추천까지.
- **ChatGPT** — 구조·확장성 우선. 데이터 주도 설계, 발표자 메모, 접근성, 빌드 파이프라인.

같은 프롬프트라도 AI마다 설계 철학이 다릅니다. 좋은 결과물은 결국 **좋은 프롬프트와 선생님의 판단**에서 완성됩니다.

---
원문 자료: [slashpage](https://slashpage.com/hjjaschool/4z7pvx2ked3z12ek8653) · 황지중앙초 · 태백 더배움공동체 · 2026.05.27.
