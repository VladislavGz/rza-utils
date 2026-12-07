import type { TAxisScaleArgs, TAxisScaleData } from "../coreTypes";

/**
 * Функция принимает параметры мастабирования оси и возвращает объект данных масштабирования
 */
export function getAxisScaleData({ fromValue, toValue, pxWidth, minPxStep, steps }: TAxisScaleArgs): TAxisScaleData {
    const dValue = toValue - fromValue;

    let kv = pxWidth / dValue;

    const a = Math.trunc(pxWidth / minPxStep);
    const b = dValue / a;

    const step = getNearestGreater(b, steps);
    const stepPx = kv * step;
    const startValue = fromValue < 0 ? Math.trunc(fromValue / step) * step : (Math.trunc(fromValue / step) + 1) * step;
    const startPx = (startValue - fromValue) * kv;

    return {
        stepValue: step,
        stepPx,
        startPx,
        startValue
    }
}

function getNearestGreater(value: number, steps: number[]): number {
    if (!steps.length || steps.some((s) => s <= 0) || !Number.isFinite(value)) {
        throw new Error('steps must be positive and non-empty, value must be finite');
    }

    // ищем минимальное число вида s * 10^k, которое >= value
    const EPS = 1e-9; // относительный допуск на погрешность float

    const startExp =
        value > 0 ? Math.floor(Math.log10(value)) - 1 : -1;

    for (let k = Math.max(startExp, -320); k <= 320; k++) {
        const mult = Math.pow(10, k);
        let best = Infinity;

        for (const s of steps) {
            const cand = s * mult;
            if (cand >= value - Math.abs(cand) * EPS && cand < best) {
                best = cand;
            }
        }

        if (Number.isFinite(best)) {
            // убираем хвосты вроде 0.30000000000000004
            return Number(best.toPrecision(12));
        }
    }

    return NaN;
}
