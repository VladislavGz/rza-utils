import type { TLineStyle } from "../core/Phasor/types";
import type { TVahViewPosition } from "../core/Vah/types";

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
    softwareVersion: string;
    device: string;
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
    color: string;
    lineWidth: number;
    lineStyle: TLineStyle;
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
    id: string;
    tableName: string;
    points: TVahPoint[];
    style: TVahStyle;
    isVisible: boolean;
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
 * Режим просмотра
 */
export type TVahViewerMode = 'grapher' | 'table';

/**
 * Состояние просмотрщика
 */
export type TVahViewerState = {
    viewMode: TVahViewerMode;
    files: TVahFile[];
    activeTabId: string | null;
}

/**
 * Опции панели управления просмотрщиком
 */
export type TVahPanelOptions = {
    /**
     * Отображать информацию о файле
     * ***общая настройка для всех файлов
     */
    info: boolean;

    /**
     * Отображать легенду
     * ***общая настройка для всех файлов
     */
    legend: boolean;

    /**
     * Автомасштабирование
     * ***индивидуальная настройка для всех файлов
     */
    autoscale: boolean;

    /**
     * Сглаживание
     */
    smooth: boolean;

    /**
     * Отображение точек
     */
    points: boolean;

    /**
     * Примагничивание курсора к точкам
     */
    magnet: boolean;

    /**
     * Окно настроек
     */
    settings: boolean;
}

export type TVahPanelOption = keyof TVahPanelOptions;