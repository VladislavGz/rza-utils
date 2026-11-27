import type { TColorMode } from "#lib/types/types.ts";
import { Drawer } from "../Drawer/Drawer";
import type { IDrawerSubclass } from "../Drawer/types";



export class Vah extends Drawer implements IDrawerSubclass {

    #colorMode: TColorMode = 'dark';

    constructor(container: HTMLDivElement, staticCnv: HTMLCanvasElement, dynamicCnv: HTMLCanvasElement) {
        super(container, staticCnv, dynamicCnv);

        super.on('resize', () => {
            this.rerender();
        });
    }

    #calcStatic() {

    }

    #calcDynamic() {

    }

    #drawStatic() {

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
        this.#calcStatic();
        this.#drawStatic();
    }

    renderDynamic() {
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


}