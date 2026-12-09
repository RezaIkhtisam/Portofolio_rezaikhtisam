import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function withBasePath(path: string): string {
  if (!path) return path;
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  if (BASE_PATH && path.startsWith(BASE_PATH)) {
    return path;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalizedPath}`;
}

export function lerp(start: number, end: number, factor: number) {
  return start + (end - start) * factor;
}

export function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}
