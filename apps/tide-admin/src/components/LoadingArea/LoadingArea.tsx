import { cn } from "@tide-web/libs";
import type { ComponentProps, ReactElement } from "react";

import "./LoadingArea.css";

export interface LoadingAreaProps extends Omit<ComponentProps<"div">, "aria-busy"> {
  /** 스크린 리더에 읽히는 문구. 기본값 `불러오는 중`. */
  label?: string;
  /** 300ms 뒤에 드러낸다. 틀까지 통째로 바꾸는 자리(라우트 전체)에만 쓴다. 기본값 `false`. */
  delayed?: boolean;
}

/** Skeleton을 감싸는 로딩 자리. `aria-busy`와 스크린 리더 문구를 단다. */
export function LoadingArea({
  label = "불러오는 중",
  delayed = false,
  className,
  children,
  ...props
}: LoadingAreaProps): ReactElement {
  return (
    <div {...props} aria-busy="true" className={cn(delayed && "loading-area-delayed", className)}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
