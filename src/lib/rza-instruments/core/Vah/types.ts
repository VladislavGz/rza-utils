import type { TVahTable } from "#lib/rza-instruments/vah-viewer/types.ts";
import type { TCtxPoint } from "../Drawer/types"

/**
 * Масштаб графика ВАХ
 */
export type TVahScale = {
    /**
     * Масштаб по току (А/px)
     */
    currentScale: number;

    /**
     * Масштаб по напряжению (V/px)
     */
    voltageScale: number;
}

/**
 * Позиция просмотра
 */
export type TVahViewPosition = {
    /**
     * Масштаб
     */
    scale: TVahScale;

    /**
     * Смещение
     */
    origin: TCtxPoint;
}

/**
 * Настройки отображения
 */
export type TVahViewSettings = {
    /**
     * Сглаживание характеристик
     */
    useSmoothing: boolean;

    /**
     * Отображение точек храактеристики
     */
    showPoints: boolean;
}

/**
 * Объект статического кадра графика ВАХ
 */
export type TVahStaticFrame = {
    /**
     * Непосредственно данные для отрисовки ВАХ
     */
    data: TVahTable[];

    viewPosition: TVahViewPosition;

    viewSettings: TVahViewSettings;
}

/**
 * Объект динамического кадра графика ВАХ
 */
export type TVahDynamicFrame = {
    /**
     * Положение курсора
     */
    cursor: TCtxPoint | null;
}

/**
 * Стиль графика ВАХ
 */
export type TVahGraphicStyle = {
    fontSize: number;
    fontFamily: string;
    fontColor: string;
    gridColor: string;
    cursorColor: string;
}

/**
 * Объект настроект графика ВАХ
 */
export type TVahSettings = {
    /**
     * Постоянная масштабирования
     */
    scaleConst: number;
}

export interface IVahScaleEvent {
    eventName: 'scale';
    scale: TVahScale;
}

export interface IVahMoveEvent {
    eventName: 'move';
    movement: TCtxPoint;
}

export type TVahEventMap = {
    scale: IVahScaleEvent;
    move: IVahMoveEvent;
}

export type TVahEventName = keyof TVahEventMap;

export type TVahEventHandler<E extends TVahEventName = TVahEventName> =
    (event: TVahEventMap[E]) => void;