/* eslint-disable @typescript-eslint/no-unused-vars */
import axios, { CancelTokenSource } from "axios";

const CancelToken = axios.CancelToken;

type CancelTokenRequestHandler = {
  cancelToken?: CancelTokenSource;
  handleRequestCancellation: () => CancelTokenSource;
};

export function createCancelTokenHandler<T extends object>(apiObject: T) {
  const cancelTokenHandler: Record<keyof T, CancelTokenRequestHandler> = {} as Record<keyof T, CancelTokenRequestHandler>;

  Object.getOwnPropertyNames(apiObject).forEach((propertyName) => {
    const cancelTokenRequestHandler: CancelTokenRequestHandler = {
      cancelToken: undefined,
      handleRequestCancellation: () => {
        if (cancelTokenRequestHandler.cancelToken) {
          cancelTokenRequestHandler.cancelToken.cancel(`${propertyName} canceled`);
        }

        cancelTokenRequestHandler.cancelToken = CancelToken.source();
        return cancelTokenRequestHandler.cancelToken;
      },
    };

    cancelTokenHandler[propertyName as keyof T] = cancelTokenRequestHandler;
  });

  return cancelTokenHandler;
}

export function generateGradientColors(count: number): string[] {
  return Array.from({ length: count }, (_, i) => {
    const hue = Math.round((360 / count) * i);
    return `hsl(${hue}, 70%, 90%)`;
  });
}

function adjustForText(hsl: string): string {
  const match = hsl.match(/hsl\((\d+),\s*([\d.]+)%,\s*([\d.]+)%\)/);
  if (!match) return hsl;

  const [_, h, s, l] = match;
  const hue = parseInt(h, 10);
  const sat = parseInt(s, 10);
  const light = parseInt(l, 10);

  return `hsl(${hue}, ${Math.min(100, sat + 30)}%, ${Math.max(10, light - 55)}%)`;
}
export function addOpacity(color: string, opacity: number): string {
  if (!color.includes(",")) color = color.replaceAll(" ", ",");
  const rgbMatch = color.match(/rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)/);
  if (rgbMatch) {
    const [_, r, g, b] = rgbMatch;
    return `rgb(${r} ${g} ${b} / ${opacity}%)`;
  }

  const hslMatch = color.match(/hsl\(\s*(\d+),\s*([\d.]+)%,\s*([\d.]+)%\s*\)/);
  if (hslMatch) {
    const [_, h, s, l] = hslMatch;
    return `hsl(${h} ${s}% ${l}% / ${opacity}%)`;
  }

  throw new Error("Unsupported color format. Only rgb(...) or hsl(...) allowed.");
}
export function assignGradientColorPairs<T extends { level: number; name: string }>(items: T[]): Array<T & { bg: string; text: string }> {
  const sorted = [...items].sort((a, b) => a.level - b.level);
  const colors = generateGradientColors(sorted.length);

  return sorted.map((item, i) => {
    const bg = colors[i];
    const text = adjustForText(bg);
    return { ...item, bg, text, bgOpacity: addOpacity(bg, 25) };
  });
}
export function randomBgColor(opacity: number = 10): string {
  const hue = Math.floor(Math.random() * 360); // Hue từ 0–360
  const saturation = 70; // % độ bão hòa
  const lightness = 60; // % độ sáng

  return `hsl(${hue} ${saturation}% ${lightness}% / ${opacity}%)`;
}

export function capitalize(s: string): string {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}
