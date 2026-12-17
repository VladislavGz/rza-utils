import Tooltip from '#lib/ui-kit/Tooltip/Tooltip.svelte';
import { mount, unmount } from 'svelte';
import type { Action } from 'svelte/action';
import type { TTooltipOptions, TTooltipTriggerInfo, TTooltipData, TTooltipSettings } from './types';

let counter = 0;

const settings: TTooltipSettings = {
    showDelay: 1000,
    hideDelay: 100,
    offset: 10
}

function makeTrigger(node: HTMLElement, options: TTooltipOptions): TTooltipTriggerInfo {
    const { top, left, right, bottom, width, height } = node.getBoundingClientRect();
    return {
        top,
        left,
        right,
        bottom,
        width,
        height,
        preferredPlacement: options.placement || 'auto',
        offset: settings.offset
    };
}

export const tooltip: Action<HTMLElement, TTooltipOptions | undefined> = (
    node,
    initialOptions
) => {
    const id = `svelte-tooltip-${++counter}`;

    const data: TTooltipData = $state({
        id,
        content: '',
        visible: false,
        trigger: null,
    });

    let options: TTooltipOptions = {
        content: '',
        placement: 'auto',
    };

    let component: ReturnType<typeof mount> | null = null;
    let showTimer: ReturnType<typeof setTimeout> | null = null;
    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    node.setAttribute('aria-describedby', id);

    function parseOptions(opts: TTooltipOptions | undefined) {
        // string-вариант можно оставить, если он ещё нужен
        if (opts) options = { ...options, ...opts };
        data.content = options.content;

        // если тултип открыт, а контент стал пустым — прячем
        if (!options.content && data.visible) hide();
    }

    function ensureMounted() {
        if (component) return;
        component = mount(Tooltip, {
            target: document.body,
            props: { data },
        });
    }

    function show() {
        if (!options.content) return;
        ensureMounted();
        data.content = options.content;
        data.trigger = makeTrigger(node, options);
        data.visible = true;
    }

    function hide() {
        data.visible = false;
    }

    function clearTimers() {
        if (showTimer) clearTimeout(showTimer);
        if (hideTimer) clearTimeout(hideTimer);
        showTimer = hideTimer = null;
    }

    const onEnter = () => {
        clearTimers();
        if (!options.content) return; //не запускаем таймер впустую
        showTimer = setTimeout(show, settings.showDelay);
    };

    const onLeave = () => {
        clearTimers();
        hideTimer = setTimeout(hide, settings.hideDelay);
    };

    const onFocus = () => {
        clearTimers();

        /**
         * NOTE
         * микротаска нужна, чтобы выбросить show за пределы синхронного реактивного
         * эффекта. В противном случае можно получить ошибку state_unsafe_mutation.
         * 
         * В onEnter от этого спасает setTimeout
         */
        queueMicrotask(show);
    };

    const onBlur = () => {
        clearTimers();

        /**
         * NOTE
         * микротаска нужна, чтобы выбросить hide за пределы синхронного реактивного
         * эффекта. В противном случае можно получить ошибку state_unsafe_mutation.
         * 
         * В onLeave от этого спасает setTimeout
         */
        queueMicrotask(hide);
    };

    const onScrollOrResize = () => {
        if (data.visible) data.trigger = makeTrigger(node, options);
    };

    /**
     * Слушатели навешиваем ВСЕГДА, независимо от того, есть ли сейчас content,
     * т.к. content реактивен и может появиться потом
     */
    node.addEventListener('mouseenter', onEnter);
    node.addEventListener('mouseleave', onLeave);
    node.addEventListener('focus', onFocus);
    node.addEventListener('blur', onBlur);
    window.addEventListener('scroll', onScrollOrResize, true);
    window.addEventListener('resize', onScrollOrResize);

    parseOptions(initialOptions);

    return {
        update(opts) {
            parseOptions(opts);
            if (data.visible) data.trigger = makeTrigger(node, options);
        },
        destroy() {
            clearTimers();
            node.removeEventListener('mouseenter', onEnter);
            node.removeEventListener('mouseleave', onLeave);
            node.removeEventListener('focus', onFocus);
            node.removeEventListener('blur', onBlur);
            window.removeEventListener('scroll', onScrollOrResize, true);
            window.removeEventListener('resize', onScrollOrResize);
            node.removeAttribute('aria-describedby');
            if (component) {
                unmount(component);
                component = null;
            }
        },
    };
};