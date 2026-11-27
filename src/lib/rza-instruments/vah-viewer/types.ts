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
 * Таблица ВАХ
 */
export type TVahTable = {
    tableName: string;
    points: Array<{
        voltage: number;
        current: number;
    }>
}

export type TVahContentSuccess = {
    status: 'success';
    content: {
        info: TVahFileInfo;
        data: TVahTable[]
    }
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