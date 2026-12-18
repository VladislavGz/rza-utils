import type { TVahFile } from "../types";

function escapeXmlAttr(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/'/g, '&apos;');
}

/**
 * Формат даты в стиле .NET "O" (7 знаков после точки) с локальным смещением.
 */
function formatDateTime(date: Date): string {
    if (Number.isNaN(date.getTime())) return '';

    const pad = (n: number, len = 2) => String(n).padStart(len, '0');

    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());
    const fractional = pad(date.getMilliseconds(), 3) + '0000';

    const offsetMinutes = -date.getTimezoneOffset();
    const sign = offsetMinutes >= 0 ? '+' : '-';
    const abs = Math.abs(offsetMinutes);
    const tzHours = pad(Math.floor(abs / 60));
    const tzMins = pad(abs % 60);

    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${fractional}${sign}${tzHours}:${tzMins}`;
}

/**
 * NOTE: Стандартная сериализация JS переводит очень малые числа
 * (по модулю меньше 1e-6) в экспоненциальную запись (например, 1e-7).
 * Хотя XML и .NET double.Parse обычно её понимают, для надёжности
 * и совместимости с RETOM-21 такие значения форматируем через toFixed(12)
 * с удалением хвостовых нулей.
 */
function formatNumber(value: number): string {
    if (!Number.isFinite(value)) return '0';
    if (value === 0) return '0';

    if (Math.abs(value) < 1e-6) {
        const fixed = value.toFixed(12).replace(/\.?0+$/, '');
        return fixed === '' || fixed === '-' ? '0' : fixed;
    }

    return String(value);
}

export async function serializeVahFile(file: TVahFile): Promise<string> {
    // Отдаём управление event loop сразу, чтобы вызов не блокировал текущий тик.
    // Для файлов на сотни точек дальнейшая синхронная сборка занимает меньше
    // миллисекунды и не заметна для UI.
    await new Promise<void>(resolve => setTimeout(resolve, 0));

    if (file.content.status !== 'success') {
        throw new Error(
            `Невозможно сериализовать файл "${file.name}": статус содержимого — ${file.content.status}`
        );
    }

    const { info, data } = file.content.content;
    const arrResources = data.map((_, i) => `txtTable${i + 1}`).join(';');

    const lines: string[] = [];

    lines.push('<?xml version="1.0" encoding="utf-8"?>');
    lines.push('<RETOM-21>');

    lines.push(
        `  <Info` +
        ` Tester="${escapeXmlAttr(info.tester)}"` +
        ` Device="${escapeXmlAttr(info.device)}"` +
        ` Protection="${escapeXmlAttr(info.protection)}"` +
        ` Substation="${escapeXmlAttr(info.substation)}"` +
        ` Organization="${escapeXmlAttr(info.organization)}"` +
        ` DateTime="${formatDateTime(info.dateTime)}"` +
        ` DeviceNumber="${info.deviceNumber}"` +
        ` SoftwareVersion="${escapeXmlAttr(info.softwareVersion)}" />`
    );

    lines.push(
        `  <TransCur CollectionCount="${data.length}" num_table="${data.length}" arrResources="${arrResources}">`
    );

    data.forEach((table, index) => {
        lines.push(
            `    <Collection__${index}` +
            ` vwColor="${escapeXmlAttr(table.style.color)}"` +
            ` vwLineWidth="${table.style.lineWidth}"` +
            ` vwLineStyle="${table.style.lineStyle}">`
        );

        table.points.forEach((point, pointIndex) => {
            lines.push(
                `      <Point_${pointIndex} Amper="${formatNumber(point.current)}" Volt="${formatNumber(point.voltage)}" />`
            );
        });

        // RETOM-21 пишет пустой узел в каждой коллекции
        lines.push('      <AddPoint_0 AmperAdd="" VoltAdd="" />');
        lines.push(`      <TableName_1 Value="${escapeXmlAttr(table.tableName)}" />`);
        lines.push(`    </Collection__${index}>`);
    });

    lines.push('  </TransCur>');
    lines.push('</RETOM-21>');

    // BOM + CRLF для максимального совпадения с выводом РЕТОМ-21 под Windows.
    // Важно: не пропускаем строку через Blob.text() — он удаляет ведущий BOM.
    return '\uFEFF' + lines.join('\r\n');
}