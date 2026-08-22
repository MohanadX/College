import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<F extends (...args: any[]) => any>(
  fn: F,
  delay: number,
) {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  const debounced = function (
    this: ThisParameterType<F>,
    ...arg: Parameters<F>
  ) {
    if (timeout) clearTimeout(timeout);

    timeout = setTimeout(() => fn.apply(this, arg), delay);
  };

  debounced.cancel = () => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
  };

  return debounced;
}
