import type { TLineStyle } from "#lib/rza-instruments/core/Phasor/types.ts";
import { getId } from "#lib/utils/getId.ts";
import type { TVahContent, TVahFileInfo, TVahPoint, TVahStyle, TVahTable } from "../types";
import { defaultColorApi } from "./defColor";

function getAttr(el: Element | null | undefined, name: string): string {
    return el?.getAttribute(name) ?? '';
}

function parseDateTime(raw: string): Date {
    if (!raw) return new Date(0);

    /**
     * JS Date понимает только миллисекунды (3 знака), а РЕТОМ пишет 7:
     * "2026-10-22T14:45:37.7363313+03:00" -> "...37.736+03:00"
     */
    const trimmed = raw.replace(/(\.\d{3})\d+/, '$1');
    const d = new Date(trimmed);
    return Number.isNaN(d.getTime()) ? new Date(0) : d;
}

function extractIndex(tagName: string): number {
    const m = tagName.match(/_(\d+)$/);
    return m ? parseInt(m[1], 10) : Number.MAX_SAFE_INTEGER;
}

function parsePointElement(
    el: Element,
    currentAttr: string,
    voltageAttr: string,
): TVahPoint | null {
    const current = parseFloat(el.getAttribute(currentAttr) ?? '');
    const voltage = parseFloat(el.getAttribute(voltageAttr) ?? '');
    if (!Number.isFinite(current) || !Number.isFinite(voltage)) return null;
    return { voltage, current };
}

function isLineStyle(str: string | null): boolean {
    if (str === 'solid' || str === 'dashed') return true;
    return false;
}

function parseStyle(el: Element): TVahStyle {
    const colorRaw = el.getAttribute('vwColor');
    const color = colorRaw && colorRaw.trim() !== '' ? colorRaw.trim() : defaultColorApi.getNextColor();

    const lineWidthRaw = el.getAttribute('vwLineWidth');
    let lineWidth: number = 2;
    if (lineWidthRaw) {
        const n = parseFloat(lineWidthRaw);
        if (Number.isFinite(n)) lineWidth = n;
    }

    const lineStyleRaw = el.getAttribute('vwLineStyle');
    const lineStyle = (isLineStyle(lineStyleRaw) ? lineStyleRaw : 'solid') as TLineStyle;

    return { color, lineWidth, lineStyle };
}

/**
 * Синхронный парсер. Использует DOMParser — работает в браузере.
 */
function parseVahText(text: string): { info: TVahFileInfo, data: TVahTable[] } {
    // Срезаем UTF-8 BOM, если он есть в начале строки
    const clean = text.replace(/^\uFEFF/, '');

    const doc = new DOMParser().parseFromString(clean, 'application/xml');

    const parseError = doc.querySelector('parsererror');
    if (parseError) {
        throw new Error('Invalid XML: ' + (parseError.textContent ?? 'unknown parse error'));
    }

    const root = doc.documentElement;
    if (!root || root.tagName !== 'RETOM-21') {
        throw new Error(
            'Not a RETOM-21 file: root element is <' + (root?.tagName ?? 'missing') + '>'
        );
    }

    // --- Info ---
    const infoEl = root.querySelector('Info');
    const info: TVahFileInfo = {
        tester: getAttr(infoEl, 'Tester'),
        protection: getAttr(infoEl, 'Protection'),
        substation: getAttr(infoEl, 'Substation'),
        organization: getAttr(infoEl, 'Organization'),
        dateTime: parseDateTime(getAttr(infoEl, 'DateTime')),
        deviceNumber: parseInt(getAttr(infoEl, 'DeviceNumber'), 10) || 0,
        softwareVersion: getAttr(infoEl, 'SoftwareVersion'),
        device: getAttr(infoEl, 'Device'),
    };

    // --- Таблицы (коллекции ВАХ) ---
    const transCur = root.querySelector('TransCur');
    const data: TVahTable[] = [];

    if (transCur) {
        const collections = Array.from(transCur.children)
            .filter(el => /^Collection__\d+$/.test(el.tagName))
            .sort((a, b) => extractIndex(a.tagName) - extractIndex(b.tagName));

        defaultColorApi.reset();

        for (const coll of collections) {
            // Имя таблицы: первый TableName_N
            // const tableNameEl = collChildren.find(el => /^TableName_\d+$/.test(el.tagName));
            const tableNameEl = coll.querySelector('TableName_1');
            const tableName = getAttr(tableNameEl, 'Value');

            const style = parseStyle(coll);

            const points: TVahPoint[] = [];
            const pointEls = Array.from(coll.children)
                .filter(el => /^Point_\d+$/.test(el.tagName))
                .sort((a, b) => extractIndex(a.tagName) - extractIndex(b.tagName));

            /**
             * Данные ВАХ, записанные в таблицах не меняются, поэтому диапазоны
             * удобно определить сразу, на этапе парсинга
             */
            const ranges: TVahTable['ranges'] = {
                current: {
                    min: Infinity,
                    max: -Infinity
                },

                voltage: {
                    min: Infinity,
                    max: -Infinity
                }
            }

            for (const el of pointEls) {
                const p = parsePointElement(el, 'Amper', 'Volt');
                if (!p) continue;

                points.push(p);

                if (p.current < ranges.current.min) ranges.current.min = p.current;
                if (p.current > ranges.current.max) ranges.current.max = p.current;
                if (p.voltage < ranges.voltage.min) ranges.voltage.min = p.voltage;
                if (p.voltage > ranges.voltage.max) ranges.voltage.max = p.voltage;
            }

            data.push({ id: getId(), tableName, points, style, ranges, isVisible: true });
        }
    }

    return { info, data };
}

export async function parseVahContent(file: File): Promise<TVahContent> {
    if (!file.name.toLowerCase().endsWith('.r21_transi')) return {
        status: 'error',
        message: `Файл ${file.name} не может быть открыт, так как его формат не поддерживается`
    }

    try {
        const text = await file.text();
        return {
            status: 'success',
            content: parseVahText(text),
            viewPosition: 'auto'
        }
    } catch (error) {
        console.error(error);

        return {
            status: 'error',
            message: `При чтении файла ${file.name} произошла ошибка`
        }
    }
}