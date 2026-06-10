---
name: project-home1004-qa
description: Home1004 페이지 QA 이력 — 토큰 위반, 테스트 누락 컴포넌트, 구조적 특이사항
metadata:
  type: project
---

Home1004 페이지(/src/pages/Home1004/)는 2026-06-10 기준 QA 수행됨.

**Why:** Figma 원본(node 40057217:80990) 대비 코드 구현 품질 검증 목적.

**How to apply:** 다음 QA 수행 시 이 기록을 기준선으로 삼아 개선 여부 확인.

주요 발견:

- test.tsx 파일 누락 컴포넌트 17개 (전체 25개 중)
- Tailwind 기본 `text-sm` 2곳 사용 (composite utility `body-reading-small-bold` / `body-small-semibold` 대체 가능)
- primitive 토큰 직접 참조 2곳: `var(--red-500)`, `var(--fill-disabled-02)` (semantic 사용 권장)
- Home1004.tsx 인라인 style로 calc(var(--space-40) - var(--space-16)) 사용 — 기능상 문제 없으나 Tailwind 클래스로 전환 권장
- Home1004.tsx에 test.tsx 없음
- 빌드 통과, 하드코딩 색상값 없음
