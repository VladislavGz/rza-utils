import type { TColorMode } from "#lib/types/types.ts";
import { Drawer } from "../Drawer/Drawer";
import type { IDrawerSubclass } from "../Drawer/types";
import type { TSchemeKzDynamicFrame, TSchemeKzEventHandler, TSchemeKzEventName, TSchemeKzSettings, TSchemeKzStaticFrame } from "./types";

export class SchemeKz extends Drawer implements IDrawerSubclass {
    static settings: TSchemeKzSettings = {
        style: {
            dark: {
                fontSize: 14,
                fontColor: '#eeeeee',
                fontFamily: 'monospace',
                schemeColor: '#aaaaaa'
            },

            light: {
                fontSize: 14,
                fontColor: '#000000',
                fontFamily: 'monospace',
                schemeColor: '#333333'
            }
        }
    }

    #schemeKzEventEmitter: Record<TSchemeKzEventName, Array<TSchemeKzEventHandler>>;

    #staticFrame: TSchemeKzStaticFrame | null = null;

    #dynamicFrame: TSchemeKzDynamicFrame = {
        controlDistance: 50
    }

    #colorMode: TColorMode = 'dark';

    constructor(container: HTMLDivElement, staticCnv: HTMLCanvasElement, dynamicCnv: HTMLCanvasElement) {
        super(container, staticCnv, dynamicCnv);

        super.on('resize', () => {
            this.rerender();
        });

        super.on('mousemove', (e) => {
            console.log(e.x, e.y);
        });

        this.#schemeKzEventEmitter = {
            drag: []
        }
    }

    #drawStatic() {
        const ctx = this.staticLayer.ctx;
        const style = SchemeKz.settings.style[this.#colorMode];

        ctx.strokeStyle = style.schemeColor;
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.arc(50, 50, 20, 0, 2*Math.PI);
        ctx.moveTo(70, 110);
        ctx.arc(50, 110, 20, 0, 2*Math.PI);
        ctx.moveTo(70, 170);
        ctx.arc(50, 170, 20, 0, 2*Math.PI);
        ctx.stroke();
    }

    #drawDynamic() {

    }

    destroy() {
        super.destroy();
    }

    clearStatic() {
        this.staticLayer.ctx.clearRect(0, 0, this.staticLayer.cnv.width, this.staticLayer.cnv.height);
    }

    clearDynamic() {
        this.dynamicLayer.ctx.clearRect(0, 0, this.dynamicLayer.cnv.width, this.dynamicLayer.cnv.height);
    }

    renderStatic() {
        this.#drawStatic();
    }

    renderDynamic() {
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

    setStaticFrame(frame: TSchemeKzStaticFrame) {
        this.#staticFrame = frame;
        this.rerenderStatic();
    }

    setDynamicFrame(frame: TSchemeKzDynamicFrame) {
        this.#dynamicFrame = frame;
        this.renderDynamic();
    }

    setColorMode(colorMode: TColorMode) {
        this.#colorMode = colorMode;
        this.rerender();
    }

    onSchemeKz<E extends TSchemeKzEventName>(eventName: E, callback: TSchemeKzEventHandler<E>) {
        (this.#schemeKzEventEmitter[eventName] as Array<TSchemeKzEventHandler<E>>).push(callback);
    }
}