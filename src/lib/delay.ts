export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function randomDelay(minMs: number, maxMs: number) {
  return delay(minMs + Math.random() * (maxMs - minMs));
}
