# 0004. Skeleton 기준: 어느 영역에, 언제, 어떤 모양으로 보이나

- 상태: 채택
- 날짜: 2026-12-06

## 맥락

tide-admin은 루트 `src/app/loading.tsx`가 `PageSkeleton`을 그린다. 데이터는 모두 `"use cache"` 목업이라 화면이 거의 바로 오는데도, 라우트를 옮길 때 Skeleton이 잠깐 번쩍였다가 사라졌다.

- Cache Components를 켠 앱에서 `loading.js`는 보통의 `<Suspense>` 경계다(Next.js 16.4.6 문서). 경계가 새로 걸리면 React는 fallback을 바로 그린다.
- prefetch가 끝난 정적 라우트는 fallback 없이 바뀐다. 그러나 prefetch가 아직 진행 중이거나, 개발 서버가 라우트를 컴파일하거나, `cacheLife`가 지나 다시 계산할 때는 fallback이 수십~수백 ms 동안 보인다.
- 짧게 번쩍이는 Skeleton은 「느리다」는 인상만 남긴다. 그 시간이면 아무것도 안 보이는 편이 더 빠르게 느껴진다.

## 결정

로딩 표시는 틀이 이미 보이는지로 나눈다.

| 자리                                       | 보이는 것                                               |
| ------------------------------------------ | ------------------------------------------------------- |
| 라우트 전체(`PageSkeleton`, 틀까지 바뀐다) | 0~300ms 없음, 그 뒤 150ms 페이드 인                     |
| 셸의 틀 안(카드·표가 이미 보인다)          | 바로 Skeleton. 틀 안이 비어 있으면 깨진 화면처럼 보인다 |
| 버튼 동작                                  | `Button loading`(Skeleton 아님). 이 ADR 범위 밖         |

- 라우트 지연은 CSS `animation-delay`로 건다(`LoadingArea delayed`). JS 타이머가 없어 서버 컴포넌트 그대로 쓰고, hydration 전 첫 페이지 로드에도 같은 기준이 적용된다. `prefers-reduced-motion`에서도 지연은 지키고 페이드만 없앤다.
- 틀 안 Skeleton은 짧게 끝나도 레이아웃이 그대로라 깜빡임이 덜하다. 지연을 걸면 빈 틀이 먼저 보여 더 나쁘다(처음에는 이곳에도 300ms를 걸었다가 되돌렸다).
- `aria-busy`와 「불러오는 중」 문구는 `LoadingArea`나 감싼 영역이 단다.

### 어느 영역을 Skeleton으로 보이나

Cache Components의 부분 프리렌더(Partial Prerender)를 따른다.

| 데이터 성질                                       | 렌더                         | 로딩 표시                      |
| ------------------------------------------------- | ---------------------------- | ------------------------------ |
| 캐시해도 되는 것(`"use cache"`, 지표·보고서 등)   | 정적 셸에 들어간다           | 없음                           |
| 요청마다 달라지는 것(실시간 피드, 온라인 상태 등) | `<Suspense>` 안에서 스트리밍 | 그 영역의 데이터 칸만 Skeleton |
| 라우트 전체(prefetch 전 이동 등)                  | 루트 `loading.tsx`           | `PageSkeleton`                 |

- 경계는 데이터를 읽는 가장 작은 단위에 건다. 카드 틀과 제목은 셸에 두고 목록만 Suspense로 감싼다. 셸이 바로 그려져 레이아웃이 움직이지 않는다.
- 데이터가 아닌 것(카드 틀, 아이콘, 이름표, 검색·필터, 표 머리줄, 세그먼트 이름·설명)은 실제 컴포넌트로 바로 그린다. 컴포넌트에 `loading` 상태를 두고 데이터 칸만 Skeleton으로 바꾼다(`CustomerSummaryCard`, `CustomerTable`, `SegmentTable`). 입력은 막는다.
- Skeleton 높이는 실제 내용과 같아야 한다. 글줄은 `SkeletonText`로 그려 줄 높이(line-height)까지 차지한다. tide `Skeleton`은 1em이라 그대로 쓰면 내용이 올 때 줄마다 몇 px씩 커진다. 줄 수와 페이지 번호 자리도 맞춘다.
- 지금 적용한 곳(목업이라 `simulateLatency`로 늦춘다)
  - `/` 「상위 회원」: 온라인 상태라 요청마다 읽는다. 800ms
  - `/sales` 「최근 구매」: 실시간 피드. 1200ms
  - `/customers` 요약 네 칸: 서버가 집계한 요약만 읽는다. 500ms
  - `/customers` 고객 표, `/customers/segments` 세그먼트 표: 고객 목록 전체를 읽는다. 1500ms
- 한 화면에서 데이터 출처가 다르면 경계도 나눈다. 빨리 오는 영역이 느린 영역을 기다리지 않는다.
- 런타임 경계는 `io()`(`next/cache`, Next.js 16.3.0+)로 건다. Cache Components 앱에서 문서가 권하는 쪽이다. `connection()`은 Cache Components를 끈 앱이나, 실제 HTTP 요청에 묶여야 한다고 드러낼 때 쓴다.

## 검토한 대안

- **`loading.tsx` 지우기:** 깜빡임은 없어지지만, 정말 느린 라우트(캐시 없는 fetch)에서 아무 반응이 없다. 앞으로 실제 API가 붙으면 다시 필요하다.
- **JS 타이머로 늦게 렌더(`useEffect` + `setTimeout`):** `'use client'`가 필요하고, hydration 전에는 동작하지 않아 첫 로드에서 기준이 흔들린다.
- **한 번 보이면 최소 노출 시간(예: 500ms) 보장:** Suspense는 내용이 오면 바로 fallback을 바꾸므로 앱에서 붙잡을 방법이 마땅치 않다. 300ms 직후에 내용이 와서 잠깐 보이는 경우는 150ms 페이드로 덜 거슬리게 한다.

## 결과

- 대부분의 라우트 이동에서 Skeleton이 보이지 않는다.
- tide `Skeleton`에 표시 지연 수단이 없어 앱 CSS로 붙였다. `docs/tide-gaps.md`에 기록한다.
