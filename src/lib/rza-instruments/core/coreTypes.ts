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
    /**
     * Начальное значение на оси
     */
    fromValue: number;

    /**
     * Конечное значение на оси
     */
    toValue: number;

    /**
     * Ширина окна просмотра в px
     */
    pxWidth: number;

    /**
     * Минимально допустимое расстояние между делениями в px
     */
    minPxStep: number;

    /**
     * Массив стандартных шагов для сетки.
     * Шаг будет взят ближайшим подходящим, кратным 10.
     * 
     * Например, если steps=[1, 2, 5], то шаги могут быть:
     * ... 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500 ...
     */
    steps: number[];
}

/**
 * Данные масштабирования оси
 */
export type TAxisScaleData = {
    /**
     * Шаг сетки в именованных единицах
     */
    stepValue: number;

    /**
     * Шаг сетки в px
     */
    stepPx: number;

    /**
     * Координата в px первой линии сетки
     */
    startPx: number;

    /**
     * Значение, соответствующее первой линии сетки
     */
    startValue: number;
}