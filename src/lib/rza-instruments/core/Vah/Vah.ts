import type { TVahPoint } from "#lib/rza-instruments/vah-viewer/types.ts";
import type { TColorMode } from "#lib/types/types.ts";
import { normalizeStrLen } from "#lib/utils/normalizeStrLen.ts";
import type { TAxisScaleData } from "../coreTypes";
import { Drawer } from "../Drawer/Drawer";
import type { IDrawerSubclass, TCtxPoint } from "../Drawer/types";
import type { TLineStyle } from "../Phasor/types";
import { getAxisScaleData } from "../utils/getAxisScaleData";
import type { IVahMoveEvent, IVahScaleEvent, TVahDynamicFrame, TVahEventHandler, TVahEventName, TVahMagnetPointData, TVahScale, TVahSettings, TVahStaticFrame, TVahViewPosition } from "./types";



export class Vah extends Drawer implements IDrawerSubclass {
    static settings: TVahSettings = {
        scaleConst: 1.2,

        axisScales: {
            minPxStep: 50,
            steps: [1, 2, 5]
        },

        scalesSize: {
            x: 50,
            y: 100
        },

        scaleLimits: {
            maxCurrentScale: 1,
            minCurrentScale: 0.0005,
            maxVoltageScale: 100,
            minVoltageScale: 0.01
        },

        magnetSize: 10,

        lineDash: {
            dashed: [4, 4],
            solid: []
        },

        style: {
            dark: {
                fontSize: 14,
                fontFamily: 'monospace',
                fontColor: '#eeeeee',
                cursorColor: '#5E6847',
                bgColor: '#111111',
                gridColor: '#333333',
                axisColor: '#555555',
                markerColor: '#1A2530'
            },

            light: {
                fontSize: 14,
                fontFamily: 'monospace',
                fontColor: '#000000',
                cursorColor: '#333333',
                bgColor: '#ffffff',
                gridColor: '#aaaaaa',
                axisColor: '#555555',
                markerColor: '#DDE7F1'
            }
        },
    }

    /**
     * Метод преобразует точку, заданную в пространстве ток-напряжение в точку контекстных координат
     * с учетом мосштаба и смещения.
     */
    static vahToCtx({
        vahPoint,
        scale,
        origin = { x: 0, y: 0 },
        baseVoltageCtx = 0
    }: {
        vahPoint: TVahPoint;
        scale: TVahScale;
        origin?: TCtxPoint;
        baseVoltageCtx?: number;
    }): TCtxPoint {
        return {
            x: vahPoint.current / scale.currentScale + origin.x,
            y: -vahPoint.voltage / scale.voltageScale + origin.y + baseVoltageCtx
        }
    }

    /**
     * Метод преобразует точку, заданную в контекстных координатах в точку пространства ток-напряжение
     * с учетом мосштаба и смещения.
     */
    static ctxToVah({
        ctxPoint,
        scale,
        origin = { x: 0, y: 0 },
        baseVoltageCtx = 0
    }: {
        ctxPoint: TCtxPoint;
        scale: TVahScale;
        origin?: TCtxPoint;
        baseVoltageCtx?: number;
    }): TVahPoint {
        return {
            current: (ctxPoint.x - origin.x) * scale.currentScale,
            voltage: -(ctxPoint.y - origin.y - baseVoltageCtx) * scale.voltageScale
        }
    }

    #vahEventHandlers = {
        scale: (event: IVahScaleEvent) => {
            this.#vahEventEmitter.scale.forEach(callback => callback(event));
        },

        move: (event: IVahMoveEvent) => {
            this.#vahEventEmitter.move.forEach(callback => callback(event));
        }
    }

    #vahEventEmitter: Record<TVahEventName, Array<TVahEventHandler>>;

    #colorMode: TColorMode = 'dark';

    /**
     * Текущий статический кадр
     */
    #currentStaticFrame: TVahStaticFrame = {
        data: [],
        viewPosition: 'auto',
        viewSettings: {
            showPoints: true,
            useSmoothing: true,
            useMagnet: true
        }
    }

    /**
     * Текущий динамический кадр
     */
    #currentDynamicFrame: TVahDynamicFrame = {
        cursor: null,
        magnetPoint: null,
    }

    /**
     * Безовое смещение по вертикали
     */
    #baseVoltageCtx: number = 0;

    /**
     * Автоматическая позиция просмотра
     */
    #autoPos: TVahViewPosition | null = null;

    constructor(container: HTMLDivElement, staticCnv: HTMLCanvasElement, dynamicCnv: HTMLCanvasElement) {
        super(container, staticCnv, dynamicCnv);

        super.on('resize', () => {
            this.#baseVoltageCtx = this.staticLayer.cnv.height;
            this.rerender();
        });

        super.on('mousemove', (e) => {
            const { cnv } = this.dynamicLayer;
            const { scalesSize } = Vah.settings;

            if (e.position.x < scalesSize.y || e.position.y > cnv.height - scalesSize.x) {
                this.setDynamicFrame({
                    cursor: null,
                    magnetPoint: null
                });

                return;
            }

            this.setDynamicFrame({
                cursor: e.position,
                magnetPoint: null
            });

            if (e.button === 'C' || e.button === 'L') {
                this.#vahEventHandlers.move({
                    eventName: 'move',
                    movement: e.movement,
                    oldVp: this.getVp()
                });
            }
        });

        super.on('mouseleave', () => {
            this.setDynamicFrame({
                cursor: null,
                magnetPoint: null
            });
        });

        super.on('wheel', (e) => {
            const { sign, modKeys } = e;
            const { scaleConst, scaleLimits } = Vah.settings;
            const k = sign < 0 ? 1 / scaleConst : scaleConst;
            const vp = this.getVp();
            const { currentScale: oldCurrentScale, voltageScale: oldVoltageScale } = vp.scale;
            let newCurrentScale, newVoltageScale;

            if (modKeys.shiftKey) {
                //масштаб по току
                newCurrentScale = Math.min(Math.max(oldCurrentScale * k, scaleLimits.minCurrentScale), scaleLimits.maxCurrentScale);
                newVoltageScale = oldVoltageScale;
            } else if (modKeys.ctrlKey) {
                //масштаб по напряжению
                newVoltageScale = Math.min(Math.max(oldVoltageScale * k, scaleLimits.minVoltageScale), scaleLimits.maxVoltageScale);
                newCurrentScale = oldCurrentScale;
            } else {
                //масштаб по обеим осям
                newCurrentScale = Math.min(Math.max(oldCurrentScale * k, scaleLimits.minCurrentScale), scaleLimits.maxCurrentScale);
                newVoltageScale = Math.min(Math.max(oldVoltageScale * k, scaleLimits.minVoltageScale), scaleLimits.maxVoltageScale);
            }

            this.#vahEventHandlers.scale({
                eventName: 'scale',
                newScale: {
                    currentScale: newCurrentScale,
                    voltageScale: newVoltageScale
                },
                oldVp: vp,
                cursor: this.#currentDynamicFrame.cursor
            })
        });

        this.#vahEventEmitter = {
            scale: [],
            move: []
        }
    }

    #calcStatic() {
        if (this.#currentStaticFrame.viewPosition !== 'auto') {
            this.#autoPos = null;
            return;
        }

        let minVoltage = 0;
        let maxVoltage = 100;
        let minCurrent = 0;
        let maxCurrent = 1;

        this.#currentStaticFrame.data.forEach(({ ranges, isVisible }) => {
            if (!isVisible) return;
            if (ranges.current.min < minCurrent) minCurrent = ranges.current.min;
            if (ranges.current.max > maxCurrent) maxCurrent = ranges.current.max;
            if (ranges.voltage.min < minVoltage) minVoltage = ranges.voltage.min;
            if (ranges.voltage.max > maxVoltage) maxVoltage = ranges.voltage.max;
        });

        const { cnv } = this.staticLayer;
        const { scalesSize } = Vah.settings;

        this.#autoPos = {
            scale: {
                currentScale: (maxCurrent - minCurrent) / (cnv.width - scalesSize.y * 2),
                voltageScale: (maxVoltage - minVoltage) / (cnv.height - scalesSize.x * 2)
            },

            origin: {
                x: scalesSize.y,
                y: -scalesSize.x
            }
        }
    }

    #calcDynamic() {
        if (this.#currentDynamicFrame.cursor === null) return;
        if (!this.#currentStaticFrame.viewSettings.useMagnet) return;
        if (!this.#currentStaticFrame.viewSettings.showPoints) return;

        const { data } = this.#currentStaticFrame;
        const { x, y } = this.#currentDynamicFrame.cursor;
        const { magnetSize } = Vah.settings;

        const from = this.ctxToVah({
            x: x - magnetSize,
            y: y + magnetSize
        });

        const to = this.ctxToVah({
            x: x + magnetSize,
            y: y - magnetSize
        });

        let magnetPoint: TVahMagnetPointData | null = null;

        /**
         * Перебираем с конца, чтобы первыми проверялись те,
         * которые нарисованы сверху
         */
        for (let i = data.length - 1; i >= 0; i--) {
            const table = data[i];
            if (!table.isVisible) continue;

            const pts = table.points;
            for (let i = 0; i < pts.length; i++) {
                const p = pts[i];
                if (p.current > from.current && p.current < to.current && p.voltage > from.voltage && p.voltage < to.voltage) {
                    magnetPoint = {
                        point: p,
                        tableId: table.id,
                        pointIndex: i
                    }

                    break;
                }
            }

            if (magnetPoint) break;
        }

        this.#currentDynamicFrame.magnetPoint = magnetPoint;
    }

    #drawScales(xScaleData: TAxisScaleData, yScaleData: TAxisScaleData) {
        const { cnv, ctx } = this.staticLayer;
        const { scalesSize } = Vah.settings;
        const style = Vah.settings.style[this.#colorMode];

        ctx.fillStyle = style.bgColor;
        ctx.fillRect(0, 0, scalesSize.y, cnv.height);
        ctx.fillRect(0, cnv.height - scalesSize.x, cnv.width, scalesSize.x);

        ctx.strokeStyle = style.gridColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(scalesSize.y + 0.5, 0);
        ctx.lineTo(scalesSize.y + 0.5, cnv.height - scalesSize.x + 0.5);
        ctx.lineTo(cnv.width - 0.5, cnv.height - scalesSize.x + 0.5);
        ctx.lineTo(cnv.width - 0.5, 0.5);
        ctx.lineTo(scalesSize.y, 0.5)
        ctx.stroke();

        //отрисовка подписей
        ctx.fillStyle = style.fontColor;
        ctx.font = `${style.fontSize}px ${style.fontFamily}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        let px = xScaleData.startPx;
        let value = xScaleData.startValue;
        let pos = cnv.height - scalesSize.x + 25;
        let fixed = xScaleData.stepValue < 1 ? xScaleData.stepValue < 0.1 ? 2 : 1 : 0;
        while (px < cnv.width) {
            if (px > scalesSize.y) ctx.fillText(`${Math.abs(value) < 1E-15 ? 0 : value.toFixed(fixed)}`, px, pos);
            px += xScaleData.stepPx;
            value += xScaleData.stepValue;
        }

        ctx.textAlign = "end";
        ctx.textBaseline = 'middle';
        px = this.#baseVoltageCtx - yScaleData.startPx;
        value = yScaleData.startValue;
        pos = scalesSize.y - 12;
        fixed = yScaleData.stepValue < 1 ? yScaleData.stepValue < 0.1 ? 2 : 1 : 0;
        while (px >= 0) {
            if (px < this.#baseVoltageCtx - scalesSize.x) ctx.fillText(`${Math.abs(value) < 1E-15 ? 0 : value.toFixed(fixed)}`, pos, px);
            px -= yScaleData.stepPx;
            value += yScaleData.stepValue;
        }
    }

    #drawGrid(xScaleData: TAxisScaleData, yScaleData: TAxisScaleData) {
        const { cnv, ctx } = this.staticLayer;
        const style = Vah.settings.style[this.#colorMode];

        //отрисовка сетки
        ctx.strokeStyle = style.gridColor;
        ctx.lineWidth = 1;
        let v;
        let px = xScaleData.startPx;
        ctx.beginPath();
        while (px < cnv.width) {
            v = Math.round(px) + 0.5;
            ctx.moveTo(v, 0);
            ctx.lineTo(v, cnv.height);
            px += xScaleData.stepPx;
        }
        ctx.stroke();

        px = this.#baseVoltageCtx - yScaleData.startPx;
        ctx.beginPath();
        while (px > 0) {
            v = Math.round(px) + 0.5;
            ctx.moveTo(0, v);
            ctx.lineTo(cnv.width, v);
            px -= yScaleData.stepPx;
        }
        ctx.stroke();

        //отрисовка осей
        const axis = this.vahToCtx({ current: 0, voltage: 0 });
        const x = Math.round(axis.x);
        const y = Math.round(axis.y);

        ctx.strokeStyle = style.axisColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(cnv.width, y);
        ctx.moveTo(x, 0);
        ctx.lineTo(x, cnv.height);
        ctx.stroke();
    }

    #drawStatic() {
        const { cnv, ctx } = this.staticLayer;
        const { minPxStep, steps } = Vah.settings.axisScales;

        const from = this.ctxToVah({ x: 0, y: cnv.height });
        const to = this.ctxToVah({ x: cnv.width, y: 0 });

        const xScaleData = getAxisScaleData({
            fromValue: from.current,
            toValue: to.current,
            pxWidth: cnv.width,
            minPxStep,
            steps
        });

        const yScaleData = getAxisScaleData({
            fromValue: from.voltage,
            toValue: to.voltage,
            pxWidth: cnv.height,
            minPxStep,
            steps
        });

        this.#drawGrid(xScaleData, yScaleData);

        this.#currentStaticFrame.data.forEach(vahTable => {
            if (!vahTable.isVisible) return;

            const pts = vahTable.points.map(vahPoint => this.vahToCtx(vahPoint));

            const lineStyle: TLineStyle = vahTable.style.lineStyle;
            const lineWidth: number = vahTable.style.lineWidth;
            const color: string = vahTable.style.color;

            ctx.lineWidth = lineWidth;
            ctx.setLineDash(Vah.settings.lineDash[lineStyle])
            ctx.strokeStyle = color;

            if (pts.length >= 2) {
                ctx.beginPath();
                ctx.moveTo(pts[0].x, pts[0].y);
                if (this.#currentStaticFrame.viewSettings.useSmoothing) {
                    if (pts.length === 2) {
                        // две точки — прямая
                        ctx.lineTo(pts[1].x, pts[1].y);
                    } else {
                        // квадратичные кривые через средние точки
                        for (let i = 1; i < pts.length - 1; i++) {
                            const xc = (pts[i].x + pts[i + 1].x) / 2;
                            const yc = (pts[i].y + pts[i + 1].y) / 2;
                            ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
                        }
                        // последний сегмент — до конечной точки
                        ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
                    }
                } else {
                    for (let i = 0; i < pts.length; i++) {
                        ctx.lineTo(pts[i].x, pts[i].y);
                    }
                }
                ctx.stroke();
            }

            ctx.setLineDash([]);

            //Отрисовка точек
            const crossSize = 4;
            if (this.#currentStaticFrame.viewSettings.showPoints) {
                ctx.beginPath();
                pts.forEach(({ x, y }) => {
                    ctx.moveTo(x - crossSize, y - crossSize);
                    ctx.lineTo(x + crossSize, y + crossSize);
                    ctx.moveTo(x + crossSize, y - crossSize);
                    ctx.lineTo(x - crossSize, y + crossSize);
                })
                ctx.stroke();
            }
        });

        this.#drawScales(xScaleData, yScaleData);
    }

    #drawDynamic() {
        const { cursor, magnetPoint } = this.#currentDynamicFrame;
        if (!cursor) return;

        const { cnv, ctx } = this.dynamicLayer;
        const { scalesSize } = Vah.settings;
        const style = Vah.settings.style[this.#colorMode];

        let { x, y } = magnetPoint ? this.vahToCtx(magnetPoint.point) : cursor;
        x = Math.round(x) + 0.5;
        y = Math.round(y) + 0.5;

        //сетка курсора
        ctx.strokeStyle = style.cursorColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(scalesSize.y, y);
        ctx.lineTo(cnv.width, y);
        ctx.moveTo(x, 0);
        ctx.lineTo(x, cnv.height - scalesSize.x);
        ctx.stroke();

        //примагниченная точка
        if (magnetPoint) {
            const { point, pointIndex, tableId } = magnetPoint;
            const table = this.#currentStaticFrame.data.find(table => table.id === tableId);

            if (table) {
                const xn = x + 20.5;
                const yn = y + 20.5;

                ctx.beginPath();
                ctx.arc(x, y, Vah.settings.magnetSize, 0, 2 * Math.PI);
                ctx.stroke();

                ctx.fillStyle = style.markerColor;
                ctx.fillRect(xn, yn, 120, 100);

                ctx.fillStyle = table.style.color;
                ctx.fillRect(xn + 10, yn + 12, 100, 5);

                ctx.fillStyle = style.fontColor;
                ctx.font = `${style.fontSize}px ${style.fontFamily}`;
                ctx.textAlign = "left";
                ctx.textBaseline = 'middle';
                ctx.fillText(`${normalizeStrLen(table.tableName, 13)}`, xn + 10, yn + 35);
                ctx.fillText(`Точка ${pointIndex}`, xn + 10, yn + 52);
                ctx.fillText(`I: ${point.current.toFixed(3)} А`, xn + 10, yn + 69);
                ctx.fillText(`U: ${point.voltage.toFixed(3)} В`, xn + 10, yn + 86);
            }
        }

        //текст указателей
        const { current, voltage } = magnetPoint ? magnetPoint.point : this.ctxToVah(cursor);
        const { x: xc, y: yc } = magnetPoint ? this.vahToCtx(magnetPoint.point) : cursor;

        const xText = `${current.toFixed(2)} A`;
        const yText = `${voltage.toFixed(2)} B`;
        const xTextLen = xText.length * 8 + 20;
        const yTextLen = yText.length * 8 + 12;
        const xTextGap = 25;
        const yTextGap = 12;
        const textH = style.fontSize + 12;

        //указатели
        ctx.fillStyle = style.markerColor;
        ctx.fillRect(xc - 0.5 * xTextLen, cnv.height - scalesSize.x + xTextGap - 0.25 * textH, xTextLen, textH);
        ctx.fillRect(scalesSize.y - yTextGap + 6, yc - 0.5 * textH, -yTextLen, textH);

        //подписи указателей
        ctx.fillStyle = style.fontColor;
        ctx.font = `${style.fontSize}px ${style.fontFamily}`;

        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(xText, xc, cnv.height - scalesSize.x + xTextGap);

        ctx.textAlign = "end";
        ctx.textBaseline = 'middle';
        ctx.fillText(yText, scalesSize.y - yTextGap, yc);
    }

    destroy() {
        this.#currentStaticFrame.data = [];

        this.#currentDynamicFrame = {
            cursor: null,
            magnetPoint: null
        }

        this.#vahEventEmitter = {
            scale: [],
            move: []
        }

        super.destroy();
    }

    clearStatic() {
        this.staticLayer.ctx.clearRect(0, 0, this.staticLayer.cnv.width, this.staticLayer.cnv.height);
    }

    clearDynamic() {
        this.dynamicLayer.ctx.clearRect(0, 0, this.dynamicLayer.cnv.width, this.dynamicLayer.cnv.height);
    }

    renderStatic() {
        const { cnv } = this.staticLayer;
        if (cnv.width < 250 || cnv.height < 250) return;

        this.#calcStatic();
        this.#drawStatic();
    }

    renderDynamic() {
        const { cnv } = this.dynamicLayer;
        if (cnv.width < 250 || cnv.height < 250) return;

        this.#calcDynamic();
        this.#drawDynamic();
    }

    rerenderStatic() {
        this.clearStatic();
        this.renderStatic();
    }

    rerenderDynamic() {
        this.clearDynamic();
        this.renderDynamic();
    }

    rerender() {
        this.rerenderStatic();
        this.rerenderDynamic();
    }

    setColorMode(colorMode: TColorMode) {
        this.#colorMode = colorMode;
        this.rerender();
    }

    setStaticFrame(frame: TVahStaticFrame) {
        this.#currentStaticFrame = frame;
        this.rerender();
    }

    setDynamicFrame(frame: TVahDynamicFrame) {
        this.#currentDynamicFrame = frame;
        this.rerenderDynamic();
    }

    onVah<E extends TVahEventName>(eventName: E, callback: TVahEventHandler<E>) {
        (this.#vahEventEmitter[eventName] as Array<TVahEventHandler<E>>).push(callback);
    }

    vahToCtx(vahPoint: TVahPoint): TCtxPoint {
        const vp = this.getVp();
        return Vah.vahToCtx({
            vahPoint,
            scale: vp.scale,
            origin: vp.origin,
            baseVoltageCtx: this.#baseVoltageCtx
        });
    }

    ctxToVah(ctxPoint: TCtxPoint): TVahPoint {
        const vp = this.getVp();
        return Vah.ctxToVah({
            ctxPoint,
            scale: vp.scale,
            origin: vp.origin,
            baseVoltageCtx: this.#baseVoltageCtx
        });
    }

    getBaseVoltageCtx() {
        return this.#baseVoltageCtx;
    }

    getVp(): TVahViewPosition {
        if (this.#currentStaticFrame.viewPosition === 'auto') return this.#autoPos as TVahViewPosition;
        return this.#currentStaticFrame.viewPosition;
    }
}