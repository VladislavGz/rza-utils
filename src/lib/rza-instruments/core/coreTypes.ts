import type { TComplex } from "./Complex/types";

/**
 * Трехфазная система
 */
export type TThreePhaseSystem = {
    phaseA: TComplex;
    phaseB: TComplex;
    phaseC: TComplex;
}

/**
 * Система симметричных составляющих
 */
export type TSymmetricalComponentsSystem = {
    A1: TComplex;
    A2: TComplex;
    A0: TComplex;
}

/**
 * Данные для расчета масштабирования оси
 */
export type TAxisScaleArgs = {
    fromValue: number;
    toValue: number;
    pxWidth: number;
    minPxStep: number;
    steps: number[];
}

/**
 * Данные масштабирования оси
 */
export type TAxisScaleData = {
    stepValue: number;
    stepPx: number;
    startPx: number;
    startValue: number;
}