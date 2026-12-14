import type { TVahPoint, TVahTable } from "#lib/rza-instruments/vah-viewer/types.ts";
import type { TColorMode } from "#lib/types/types.ts";
import type { TCtxPoint } from "../Drawer/types"
import type { TLineStyle } from "../Phasor/types";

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

    /**
     * Примагничивание курсора к точкам
     */
    useMagnet: boolean;
}

/**
 * Объект статического кадра графика ВАХ
 */
export type TVahStaticFrame = {
    /**
     * Непосредственно данные для отрисовки ВАХ
     */
    data: TVahTable[];

    viewPosition: TVahViewPosition | "auto";

    viewSettings: TVahViewSettings;
}

/**
 * Данные точки, к которой "примагничен" курсор
 */
export type TVahMagnetPointData = {
    tableId: string;
    pointIndex: number;
    point: TVahPoint;
}

/**
 * Объект динамического кадра графика ВАХ
 */
export type TVahDynamicFrame = {
    /**
     * Положение курсора
     */
    cursor: TCtxPoint | null;

    /**
     * Данные точки, к которой "примагничен" курсор
     */
    magnetPoint: TVahMagnetPointData | null;
}

/**
 * Стиль графика ВАХ
 */
export type TVahGraphicStyle = {
    fontSize: number;
    fontFamily: string;
    fontColor: string;
    bgColor: string;
    gridColor: string;
    cursorColor: string;
    axisColor: string; //цвет осей
    markerColor: string; //цвет указателей
}

/**
 * Объект настроект графика ВАХ
 */
export type TVahSettings = {
    /**
     * Постоянная масштабирования
     */
    scaleConst: number;

    /**
     * Настройки масштабирования осей
     */
    axisScales: {
        minPxStep: number;
        steps: number[]
    }

    /**
     * Размер областей для шкалы, px
     */
    scalesSize: {
        x: number; //для оси X
        y: number; //для оси Y
    }

    /**
     * Ограничения масштабирования осей
     */
    scaleLimits: {
        maxCurrentScale: number;
        minCurrentScale: number;
        maxVoltageScale: number;
        minVoltageScale: number;
    }

    /**
     * Размер области примагничивания курсора к точке
     */
    magnetSize: number;

    lineDash: Record<TLineStyle, number[]>;

    style: Record<TColorMode, TVahGraphicStyle>;
}

export interface IVahScaleEvent {
    eventName: 'scale';
    oldVp: TVahViewPosition;
    newScale: TVahScale;
    cursor: TCtxPoint | null;
}

export interface IVahMoveEvent {
    eventName: 'move';
    movement: TCtxPoint;
    oldVp: TVahViewPosition;
}

export type TVahEventMap = {
    scale: IVahScaleEvent;
    move: IVahMoveEvent;
}

export type TVahEventName = keyof TVahEventMap;

export type TVahEventHandler<E extends TVahEventName = TVahEventName> =
    (event: TVahEventMap[E]) => void;