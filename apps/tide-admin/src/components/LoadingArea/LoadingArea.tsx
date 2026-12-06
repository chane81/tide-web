import { cn } from "@tide-web/libs";
import type { ComponentProps, ReactElement } from "react";

import "./LoadingArea.css";

export interface LoadingAreaProps extends Omit<ComponentProps<"div">, "aria-busy"> {
  /** 스크린 리더에 읽히는 문구. 기본값 `불러오는 중`. */
  label?: string;
}

/** Skeleton을 감싸는 로딩 자리. `aria-busy`를 달고, 300ms가 지나야 드러난다. */
export function LoadingArea({
  label = "불러오는 중",
  className,
  children,
  ...props
}: LoadingAreaProps): ReactElement {
  return (
    <div {...props} aria-busy="true" className={cn("loading-area", className)}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
