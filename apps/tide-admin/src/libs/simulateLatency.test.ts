import { simulateLatency } from "./simulateLatency";

describe("simulateLatency", () => {
  it("ms가 지난 뒤에 끝난다", async () => {
    vi.useFakeTimers();
    let done = false;
    void simulateLatency(800).then(() => (done = true));

    await vi.advanceTimersByTimeAsync(799);
    expect(done).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(done).toBe(true);
    vi.useRealTimers();
  });
});
