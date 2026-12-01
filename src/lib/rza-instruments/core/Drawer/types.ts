import type { TColorMode } from "#lib/types/types.ts";

/**
 * Точка в координатах контекста canvas
 */
export type TCtxPoint = {
    x: number;
    y: number;
}

/**
 * Линия в координатах контекста canvas
 */
export type TCtxLine = {
    from: TCtxPoint;
    to: TCtxPoint;
}

/**
 * Клавиши-модификаторы для событий
 */
export type TModKeys = {
    altKey: boolean;
    ctrlKey: boolean;
    shiftKey: boolean;
}

interface IDrawerEventBase {
    eventName: string;
}

export type TMouseButton = 'L' | 'C' | 'R' | null;

/**
 * Интерфейс для классов, наследуемых от Drawer
 */
export interface IDrawerSubclass {
    destroy: () => void;
    rerender: () => void;
    rerenderStatic: () => void;
    rerenderDynamic: () => void;
    setColorMode: (colorMode: TColorMode) => void;
    renderStatic: () => void;
    renderDynamic: () => void;
    clearStatic: () => void;
    clearDynamic: () => void;
}

export interface IDrawerResizeEvent extends IDrawerEventBase {
    eventName: 'resize';
    width: number;
    height: number;
}

export interface IDrawerWheelEvent extends IDrawerEventBase {
    eventName: 'wheel';
    sign: number;
    modKeys: TModKeys;
}

export interface IDrawerMouseEvent extends IDrawerEventBase {
    eventName: 'click' | 'mousemove' | 'mouseup' | 'mousedown' | 'mouseenter' | 'mouseleave';
    position: TCtxPoint;
    movement: TCtxPoint;
    button: TMouseButton;
}

export type TDrawerEvent = IDrawerResizeEvent | IDrawerWheelEvent | IDrawerMouseEvent;

export type TDrawerEventMap = {
    resize: IDrawerResizeEvent;
    wheel: IDrawerWheelEvent;
    click: IDrawerMouseEvent;
    mousemove: IDrawerMouseEvent;
    mouseup: IDrawerMouseEvent;
    mousedown: IDrawerMouseEvent;
    mouseenter: IDrawerMouseEvent;
    mouseleave: IDrawerMouseEvent;
};

export type TDrawerEventName = keyof TDrawerEventMap;

export type TDrawerEventHandler<E extends TDrawerEventName = TDrawerEventName> =
    (event: TDrawerEventMap[E]) => void;

export type TGraphicLayer = {
    cnv: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
}