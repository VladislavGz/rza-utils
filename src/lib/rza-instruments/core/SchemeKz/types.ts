import type { TColorMode } from "#lib/types/types.ts";

export type TSchemeKzStyle = {
    fontSize: number;
    fontFamily: string;
    fontColor: string;
    schemeColor: string;
}

export type TSchemeKzSettings = {
    style: Record<TColorMode, TSchemeKzStyle>
}

export type TSchemeKzInteractiveState = {
    dragged: boolean;
    navigated: boolean;
    isDown: boolean;
}

export type TSchemeKzTypeOfDamage =
    'К(3)'      //трехфазное КЗ
    | 'К(1)'    //однофазное КЗ (сети с глухозаземленной нейтралью)
    | 'К(2)'    //дфухфазное КЗ
    | 'К(1,1)'  //двухфазное КЗ на землю в сети с глухозаземленной нейтралью
    | 'К(1+1)'  //двойное (распределенное) КЗ на землю в сети с глухозаземленной нейтралью
    | 'З(1)'    //однофазное замыкание на землю в сети с изолированной нейтралью
    | 'З(1,1)'  //двухфазное КЗ на землю в сети с изолированной нейтралью
    | 'З(1+1)'  //двойное (распределенное) замыкание на землю в сети с изолированной нейтралью
    | 'О(1)'    //обрыв одной фазы в сети с глухозаземленной нейтралью
    | 'О(2)'    //обрыв двух фаз в сети с глухозаземленной нейтралью
    | 'Ои(1)'   //обрыв одной фазы в сети с изолированной нейтралью
    | 'Ои(2)'   //обрыв двух фаз в сети с изолированной нейтралью

export type TSchemeKzStaticFrame = {
    damageType: TSchemeKzTypeOfDamage;
}

export type TSchemeKzDynamicFrame = {
    controlDistance: number;
}

export interface ISchemeKzDragEvent {
    eventName: 'drag';

    /**
     * Расстояние от шин до точки контроля в %, где:
     * 0% - шины ПС
     * 100% - шины противоположной ПС
     */
    controlDistance: number;
}

export type TSchemeKzEventMap = {
    drag: ISchemeKzDragEvent;
}

export type TSchemeKzEventName = keyof TSchemeKzEventMap;

export type TSchemeKzEventHandler<E extends TSchemeKzEventName = TSchemeKzEventName> =
    (event: TSchemeKzEventMap[E]) => void;