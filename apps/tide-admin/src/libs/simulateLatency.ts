/** 목업 API가 실제 서버처럼 `ms`만큼 늦게 답하게 한다. */
export function simulateLatency(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
