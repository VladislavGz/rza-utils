import type { TLineStyle } from "../core/Phasor/types";
import type { TVahViewPosition, TVahViewSettings } from "../core/Vah/types";

/**
 * Информация о файле
 */
export type TVahFileInfo = {
    tester: string;
    protection: string;
    substation: string;
    organization: string;
    dateTime: Date;
    deviceNumber: number;
}

/**
 * Точка на пространстве графика ВАХ (в координатах ток-напряжение)
 */
export type TVahPoint = {
    current: number;
    voltage: number;
}

/**
 * Стиль ВАХ для конкретной таблицы
 */
export type TVahStyle = {
    color: string | null;
    lineWidth: number | null;
    lineStyle: TLineStyle | null;
}

/**
 * Границы таблицы по оси
 */
export type TVahTableRange = {
    min: number;
    max: number;
}

/**
 * Таблица ВАХ
 */
export type TVahTable = {
    tableName: string;
    points: TVahPoint[];
    style: TVahStyle;
    ranges: {
        voltage: TVahTableRange;
        current: TVahTableRange;
    }
}

export type TVahContentSuccess = {
    status: 'success';
    content: {
        info: TVahFileInfo;
        data: TVahTable[]
    },
    viewPosition: TVahViewPosition | 'auto';
    viewSettings: TVahViewSettings;
}

type TVahContentError = {
    status: 'error';
    message: string;
}

type TVahContentLoading = {
    status: 'loading';
}

export type TVahContent = TVahContentSuccess | TVahContentError | TVahContentLoading;

export type TVahFile = {
    id: string;
    name: string;
    content: TVahContent;
}


/**
 * Состояние просмотрщика
 */
export type TVahViewerState = {
    files: TVahFile[];
    activeTabId: string | null;
}