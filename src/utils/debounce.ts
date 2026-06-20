export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  delayMs: number
) {
  let timer: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delayMs);
  };
}