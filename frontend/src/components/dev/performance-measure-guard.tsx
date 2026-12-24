"use client";

type MeasureOptions = PerformanceMeasureOptions;

function clampTime(value: string | number | undefined) {
  return typeof value === "number" && value < 0 ? 0 : value;
}

/**
 * Dev-only обход бага React/Next: при redirect/notFound во время soft-навигации
 * RSC-клиент вызывает performance.measure с отрицательным timestamp и роняет
 * dev-overlay. Ошибка не влияет на production, поэтому патч тоже только для dev.
 *
 * Удалить после обновления Next.js/React с исправлением:
 * https://github.com/vercel/next.js/issues/99032
 */
function installPerformanceMeasureGuard() {
  if (process.env.NODE_ENV !== "development" || typeof window === "undefined") {
    return;
  }

  const scope = window as Window & { __veloraPerfGuard?: boolean };

  if (scope.__veloraPerfGuard) {
    return;
  }

  scope.__veloraPerfGuard = true;

  const originalMeasure = performance.measure.bind(performance);

  performance.measure = function measure(
    name: string,
    options?: MeasureOptions | string,
    endMark?: string,
  ) {
    if (options && typeof options === "object") {
      const start = clampTime(options.start);
      const clampedEnd = clampTime(options.end);
      const end =
        typeof start === "number" &&
        typeof clampedEnd === "number" &&
        clampedEnd < start
          ? start
          : clampedEnd;

      if (start !== options.start || end !== options.end) {
        return originalMeasure(name, { ...options, start, end }, endMark);
      }
    }

    return originalMeasure(name, options, endMark);
  } as Performance["measure"];
}

installPerformanceMeasureGuard();

export function PerformanceMeasureGuard() {
  return null;
}
