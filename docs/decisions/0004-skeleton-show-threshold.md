# 0004. Skeleton 기준: 어느 영역에, 언제 보이나

- 상태: 채택
- 날짜: 2026-12-06

## 맥락

tide-admin은 루트 `src/app/loading.tsx`가 `PageSkeleton`을 그린다. 데이터는 모두 `"use cache"` 목업이라 화면이 거의 바로 오는데도, 라우트를 옮길 때 Skeleton이 잠깐 번쩍였다가 사라졌다.

- Cache Components를 켠 앱에서 `loading.js`는 보통의 `<Suspense>` 경계다(Next.js 16.4.6 문서). 경계가 새로 걸리면 React는 fallback을 바로 그린다.
- prefetch가 끝난 정적 라우트는 fallback 없이 바뀐다. 그러나 prefetch가 아직 진행 중이거나, 개발 서버가 라우트를 컴파일하거나, `cacheLife`가 지나 다시 계산할 때는 fallback이 수십~수백 ms 동안 보인다.
- 짧게 번쩍이는 Skeleton은 「느리다」는 인상만 남긴다. 그 시간이면 아무것도 안 보이는 편이 더 빠르게 느껴진다.

## 결정

로딩 표시는 걸린 시간으로 정한다.

| 걸린 시간 | 보이는 것                                           |
| --------- | --------------------------------------------------- |
| 0~300ms   | 없음. 이전 화면 자리가 비어 있다가 내용이 바로 온다 |
| 300ms~    | Skeleton을 150ms 동안 페이드 인                     |
| 버튼 동작 | `Button loading`(Skeleton 아님). 이 ADR 범위 밖     |

- 지연은 CSS `animation-delay`로 건다(`src/components/LoadingArea/`). Skeleton은 이 래퍼 안에 둔다. JS 타이머가 없어 서버 컴포넌트 그대로 쓰고, hydration 전 첫 페이지 로드에도 같은 기준이 적용된다.
- `prefers-reduced-motion`에서도 300ms 지연은 지키고 페이드만 없앤다.
- 화면에 안 보이는 동안에도 `aria-busy`와 「불러오는 중」 문구는 DOM에 있다. 300ms 안에 내용으로 바뀌면 스크린 리더가 읽기 전에 사라진다.
- 새 라우트가 자기 `loading.tsx`나 `<Suspense fallback>`에 Skeleton을 쓸 때도 같은 기준을 따른다. `LoadingArea`로 감싼다.

### 어느 영역을 Skeleton으로 보이나

Cache Components의 부분 프리렌더(Partial Prerender)를 따른다.

| 데이터 성질                                       | 렌더                         | 로딩 표시                         |
| ------------------------------------------------- | ---------------------------- | --------------------------------- |
| 캐시해도 되는 것(`"use cache"`, 지표·보고서 등)   | 정적 셸에 들어간다           | 없음                              |
| 요청마다 달라지는 것(실시간 피드, 온라인 상태 등) | `<Suspense>` 안에서 스트리밍 | 그 영역만 Skeleton(`LoadingArea`) |
| 라우트 전체(prefetch 전 이동 등)                  | 루트 `loading.tsx`           | `PageSkeleton`                    |

- 경계는 데이터를 읽는 가장 작은 단위에 건다. 카드 틀과 제목은 셸에 두고 목록만 Suspense로 감싼다. 셸이 바로 그려져 레이아웃이 움직이지 않는다.
- Skeleton 줄 수·모양은 실제 내용과 맞춘다. 내용이 와도 카드 높이가 튀지 않게 한다.
- 지금 적용한 곳(목업이라 `simulateLatency`로 늦춘다)
  - `/` 「상위 회원」: 온라인 상태라 요청마다 읽는다. 800ms
  - `/sales` 「최근 구매」: 실시간 피드. 1200ms
  - `/customers` 요약 네 칸: 서버가 집계한 요약만 읽는다. 500ms
  - `/customers` 고객 표, `/customers/segments` 세그먼트 표: 고객 목록 전체를 읽는다. 1500ms
- 한 화면에서 데이터 출처가 다르면 경계도 나눈다. 빨리 오는 영역이 느린 영역을 기다리지 않는다.
- 런타임 경계는 `connection()`(`next/server`)로 건다. canary 문서가 권하는 `io()`는 16.4.6의 `next/server`에서 내보내지 않는다.

## 검토한 대안

- **`loading.tsx` 지우기:** 깜빡임은 없어지지만, 정말 느린 라우트(캐시 없는 fetch)에서 아무 반응이 없다. 앞으로 실제 API가 붙으면 다시 필요하다.
- **JS 타이머로 늦게 렌더(`useEffect` + `setTimeout`):** `'use client'`가 필요하고, hydration 전에는 동작하지 않아 첫 로드에서 기준이 흔들린다.
- **한 번 보이면 최소 노출 시간(예: 500ms) 보장:** Suspense는 내용이 오면 바로 fallback을 바꾸므로 앱에서 붙잡을 방법이 마땅치 않다. 300ms 직후에 내용이 와서 잠깐 보이는 경우는 150ms 페이드로 덜 거슬리게 한다.

## 결과

- 대부분의 라우트 이동에서 Skeleton이 보이지 않는다.
- tide `Skeleton`에 표시 지연 수단이 없어 앱 CSS로 붙였다. `docs/tide-gaps.md`에 기록한다.
