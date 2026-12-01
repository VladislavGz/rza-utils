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
 * Таблица ВАХ
 */
export type TVahTable = {
    tableName: string;
    points: TVahPoint[];
}

export type TVahContentSuccess = {
    status: 'success';
    content: {
        info: TVahFileInfo;
        data: TVahTable[]
    },
    viewPosition: TVahViewPosition;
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