import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const toCamel = (s: string): string => {
  return s.replace(/([-_][a-z])/ig, ($1) => {
    return $1.toUpperCase()
      .replace('-', '')
      .replace('_', '');
  });
};

const isObject = (o: any): boolean => {
  return o === Object(o) && !Array.isArray(o) && typeof o !== 'function';
};

export const convertKeysToCamel = (o: any): any => {
  if (isObject(o)) {
    const n: any = {};
    Object.keys(o)
      .forEach((k) => {
        const newKey = toCamel(k);
        n[newKey] = convertKeysToCamel(o[k]);
      });
    return n;
  } else if (Array.isArray(o)) {
    return o.map((i) => {
      return convertKeysToCamel(i);
    });
  }
  return o;
};
