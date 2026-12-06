import localFont from "next/font/local";

/**
 * Pretendard를 앱이 직접 내려준다. tide 글꼴 스택(`--tide-font-sans`)에 있는 이름 `Pretendard`로 등록해
 * tide 토큰을 덮어쓰지 않고 이어 붙인다.
 * - subset: KS X 1001 한글 2,350자 + 라틴. 굵기 하나에 약 265KB, tide 타이포가 쓰는 네 굵기만 넣는다.
 * - `display: "optional"`: 처음 그릴 때(약 100ms 안) 폰트가 없으면 시스템 글꼴로 그리고 바꾸지 않는다.
 *   글꼴이 바뀌며 글자 폭이 달라져 표 열이 움직이던 것을 막는다. 이 판정은 문서 단위라 클라이언트 이동으로는
 *   바뀌지 않고, 새로 고치거나 다시 방문할 때 캐시된 Pretendard로 그린다.
 * - 네 굵기를 모두 preload한다. 일부만 받으면 한 화면에 Pretendard와 시스템 글꼴이 섞인다.
 * - `variable`은 쓰지 않는다. `<html>`에 class를 붙여 폰트 CSS·preload를 싣는 용도다. 그래서 그 변수 안에서만
 *   쓰이는 대체 글꼴 face(`adjustFontFallback`)도 만들지 않는다.
 * 옵션 값은 리터럴로만 적을 수 있다(next/font 규칙). `next/font`는 앱 코드에서만 불러야 해서 tide-admin에 같은 파일이 있다.
 */
export const pretendard = localFont({
  src: [
    {
      path: "../../node_modules/pretendard/dist/web/static/woff2-subset/Pretendard-Regular.subset.woff2",
      weight: "400",
    },
    {
      path: "../../node_modules/pretendard/dist/web/static/woff2-subset/Pretendard-Medium.subset.woff2",
      weight: "500",
    },
    {
      path: "../../node_modules/pretendard/dist/web/static/woff2-subset/Pretendard-SemiBold.subset.woff2",
      weight: "600",
    },
    {
      path: "../../node_modules/pretendard/dist/web/static/woff2-subset/Pretendard-Bold.subset.woff2",
      weight: "700",
    },
  ],
  display: "optional",
  adjustFontFallback: false,
  declarations: [{ prop: "font-family", value: "Pretendard" }],
  variable: "--font-pretendard",
});
